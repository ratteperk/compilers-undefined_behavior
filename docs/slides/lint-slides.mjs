import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright-chromium'

const args = new Set(process.argv.slice(2))
const numArg = (name, fallback) => {
    const hit = process.argv.find((a) => a.startsWith(`--${name}=`))
    return hit ? Number(hit.slice(name.length + 3)) : fallback
}

const baseArg = process.argv.find((a) => a.startsWith('--url='))
const BASE_URL = baseArg ? baseArg.slice(6).replace(/\/$/, '') : 'http://localhost:3030'
const SAVE_SHOTS = args.has('--screenshots')
const STRICT_WARN = args.has('--strict')
const PROJECTOR_CONTRAST = args.has('--aaa')

const MAX_PROSE_WORDS = numArg('max-words', 65)
const MAX_CODE_LINES = numArg('max-code', 16)
const MIN_FONT_PX = numArg('min-font', 10.5)

function countSlides(mdPath) {
    const raw = fs.readFileSync(mdPath, 'utf8')
    const lines = raw.split(/\r?\n/)
    let inFence = false
    let inFrontmatter = false
    let separators = 0

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim()
        if (line.startsWith('```')) {
            inFence = !inFence
            continue
        }
        if (inFence) continue
        if (i === 0 && line === '---') {
            inFrontmatter = true
            continue
        }
        if (inFrontmatter && line === '---') {
            inFrontmatter = false
            continue
        }
        if (!inFrontmatter && line === '---') {
            let j = i + 1
            let isSlideProps = false
            while (j < lines.length && lines[j].trim() !== '' && lines[j].trim() !== '---') {
                if (/^[a-zA-Z0-9_-]+:\s*/.test(lines[j])) isSlideProps = true
                else { isSlideProps = false; break }
                j++
            }
            if (isSlideProps && j < lines.length && lines[j].trim() === '---') {
                i = j
            }
            separators++
        }
    }
    return separators + 1
}

async function isServerUp(url) {
    try {
        const res = await fetch(url)
        return res.ok
    } catch {
        return false
    }
}

async function waitForServer(url, timeoutMs = 20000) {
    const start = Date.now()
    while (Date.now() - start < timeoutMs) {
        if (await isServerUp(url)) return true
        await new Promise((r) => setTimeout(r, 300))
    }
    return false
}

const totalSlides = countSlides(path.resolve('slides.md'))
let serverProc = null

if (!(await isServerUp(BASE_URL))) {
    const port = new URL(BASE_URL).port || '3030'
    console.log(`Starting Slidev dev server on ${BASE_URL}...`)
    serverProc = spawn('npx', ['slidev', '--port', port], {
        stdio: 'ignore',
        detached: false,
    })
    const ok = await waitForServer(BASE_URL)
    if (!ok) {
        console.error('Failed to start Slidev dev server.')
        serverProc.kill()
        process.exit(2)
    }
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })

if (SAVE_SHOTS) {
    fs.mkdirSync('.lint-screenshots', { recursive: true })
}

let errorCount = 0
let warnCount = 0

try {
    for (let n = 1; n <= totalSlides; n++) {
        await page.goto(`${BASE_URL}/${n}`, { waitUntil: 'networkidle' })
        await page.waitForSelector(
            `[data-slidev-no="${n}"] .slidev-layout, .slidev-page-${n} .slidev-layout`,
            { timeout: 5000 },
        )
        await page.evaluate(() => document.fonts.ready)
        await page.waitForTimeout(120)

        const report = await page.evaluate(
            ({ slideNo, maxProseWords, maxCodeLines, minFontPx, projectorContrast }) => {
                const errors = []
                const warns = []

                const overlay = document.querySelector('vite-error-overlay')
                if (overlay) {
                    const msg = overlay.shadowRoot?.textContent?.slice(0, 180) || 'Vite error overlay'
                    errors.push(`VITE_OVERLAY: ${msg.replace(/\s+/g, ' ').trim()}`)
                    return { errors, warns, stats: { proseWords: 0, codeLines: 0 } }
                }

                const root =
                    document.querySelector(`[data-slidev-no="${slideNo}"] .slidev-layout`) ||
                    document.querySelector(`.slidev-page-${slideNo} .slidev-layout`)
                if (!root) {
                    errors.push('MISSING_SLIDE_ROOT')
                    return { errors, warns, stats: { proseWords: 0, codeLines: 0 } }
                }

                const slideBox = root.getBoundingClientRect()

                // 1. Slide overflow
                if (root.scrollHeight > root.clientHeight + 3) {
                    errors.push(`SLIDE_V_OVERFLOW: ${Math.round(root.scrollHeight)}px > ${Math.round(root.clientHeight)}px`)
                }
                if (root.scrollWidth > root.clientWidth + 3) {
                    errors.push(`SLIDE_H_OVERFLOW: ${Math.round(root.scrollWidth)}px > ${Math.round(root.clientWidth)}px`)
                }

                // 2. Code blocks
                let totalCodeLines = 0
                root.querySelectorAll('pre.shiki').forEach((pre, idx) => {
                    if (pre.scrollWidth > pre.clientWidth + 3) {
                        errors.push(`CODE_H_SCROLL: pre#${idx + 1} (${Math.round(pre.scrollWidth)}px > ${Math.round(pre.clientWidth)}px)`)
                    }
                    const lines = pre.querySelectorAll('.line')
                    totalCodeLines += lines.length
                    lines.forEach((ln, li) => {
                        if (ln.classList.contains('highlighted') && ln.textContent.trim() === '') {
                            errors.push(`EMPTY_HIGHLIGHT_LINE: pre#${idx + 1} line ${li + 1} is blank`)
                        }
                    })
                })
                if (totalCodeLines > maxCodeLines) {
                    warns.push(`CODE_DENSITY: ${totalCodeLines} lines (budget <= ${maxCodeLines})`)
                }

                // 3. Title wrap check
                const h2 = root.querySelector('header h2')
                if (h2) {
                    const cs = getComputedStyle(h2)
                    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.25
                    if (h2.getBoundingClientRect().height > lh * 1.45) {
                        warns.push(`TITLE_WRAPS: "${h2.textContent.trim().slice(0, 48)}"`)
                    }
                }

                // 4. Elements protruding out of slide box
                root.querySelectorAll('.pd-card, .spec-ticks, .spec-matrix, pre.shiki, table, footer').forEach((el, idx) => {
                    const r = el.getBoundingClientRect()
                    if (r.width === 0 || r.height === 0) return
                    if (r.bottom > slideBox.bottom + 2 || r.right > slideBox.right + 2) {
                        errors.push(`ELEMENT_CLIPPED: box#${idx + 1} protrudes outside slide bounds`)
                    }
                })

                // 5. Sibling overlap check
                const containers = new Set()
                root.querySelectorAll('.grid, .flex, .relative').forEach((c) => containers.add(c))
                containers.forEach((parent) => {
                    const kids = [...parent.children].filter((el) => {
                        if (el.matches('button.slidev-code-copy, .slidev-code-copy')) return false
                        const cs = getComputedStyle(el)
                        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.pointerEvents === 'none') return false
                        if (el.tagName.toLowerCase() === 'svg') return false
                        const r = el.getBoundingClientRect()
                        return r.width > 4 && r.height > 4
                    })
                    for (let i = 0; i < kids.length; i++) {
                        for (let j = i + 1; j < kids.length; j++) {
                            const a = kids[i].getBoundingClientRect()
                            const b = kids[j].getBoundingClientRect()
                            const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left)
                            const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
                            if (ox > 3 && oy > 3) {
                                errors.push(`SIBLING_OVERLAP: <${kids[i].tagName.toLowerCase()}> overlaps <${kids[j].tagName.toLowerCase()}> by ${Math.round(ox)}x${Math.round(oy)}px`)
                            }
                        }
                    }
                })

                // 6. Prose word budget
                const clone = root.cloneNode(true)
                clone.querySelectorAll('pre, svg, footer, header > div:nth-child(2)').forEach((el) => el.remove())
                const proseText = (clone.textContent || '')
                    .replace(/[·|→↓↑=]/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim()
                const proseWords = proseText ? proseText.split(' ').length : 0
                if (proseWords > maxProseWords) {
                    warns.push(`PROSE_DENSITY: ${proseWords} words (budget <= ${maxProseWords})`)
                }

                // 7. Font floor + dynamic WCAG contrast (supports both dark and light themes)
                const parseRgba = (str) => {
                    const m = str.match(/rgba?\(([^)]+)\)/)
                    if (!m) return [0, 0, 0, 0]
                    const parts = m[1].split(',').map((s) => parseFloat(s.trim()))
                    return [parts[0], parts[1], parts[2], parts[3] ?? 1]
                }
                const blend = (fg, bg) => {
                    const a = fg[3]
                    return [
                        fg[0] * a + bg[0] * (1 - a),
                        fg[1] * a + bg[1] * (1 - a),
                        fg[2] * a + bg[2] * (1 - a),
                        1,
                    ]
                }
                const luminance = ([r, g, b]) => {
                    const lin = [r, g, b].map((v) => {
                        const s = v / 255
                        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
                    })
                    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
                }
                const rootBg = parseRgba(getComputedStyle(root).backgroundColor)
                const baseBg = rootBg[3] > 0.9 ? rootBg : [10, 11, 13, 1]

                const effectiveBg = (el) => {
                    const chain = []
                    for (let cur = el; cur && cur.nodeType === 1; cur = cur.parentElement) {
                        chain.push(parseRgba(getComputedStyle(cur).backgroundColor))
                    }
                    let acc = baseBg
                    for (let i = chain.length - 1; i >= 0; i--) {
                        if (chain[i][3] > 0) acc = blend(chain[i], acc)
                    }
                    return acc
                }

                const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
                const checkedEls = new Set()
                while (walker.nextNode()) {
                    const txt = walker.currentNode
                    if (!txt.nodeValue.trim()) continue
                    const el = txt.parentElement
                    if (!el || el.closest('pre') || el.closest('svg') || checkedEls.has(el)) continue
                    checkedEls.add(el)

                    const cs = getComputedStyle(el)
                    const fs = parseFloat(cs.fontSize)
                    if (fs < minFontPx && !el.closest('header') && !el.closest('footer')) {
                        warns.push(`SMALL_FONT(${fs.toFixed(1)}px): "${txt.nodeValue.trim().slice(0, 32)}"`)
                    }

                    const fg = parseRgba(cs.color)
                    const bg = effectiveBg(el)
                    const fgOnBg = blend([fg[0], fg[1], fg[2], fg[3] * parseFloat(cs.opacity)], bg)
                    const l1 = luminance(fgOnBg)
                    const l2 = luminance(bg)
                    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
                    const isLarge = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight, 10) >= 700)
                    const minRatio = isLarge ? 3.0 : (projectorContrast ? 5.5 : 4.5)
                    if (ratio < minRatio) {
                        warns.push(`LOW_CONTRAST(${ratio.toFixed(2)}): "${txt.nodeValue.trim().slice(0, 32)}"`)
                    }
                }

                return { errors, warns, stats: { proseWords, codeLines: totalCodeLines } }
            },
            {
                slideNo: n,
                maxProseWords: MAX_PROSE_WORDS,
                maxCodeLines: MAX_CODE_LINES,
                minFontPx: MIN_FONT_PX,
                projectorContrast: PROJECTOR_CONTRAST,
            },
        )

        if (SAVE_SHOTS) {
            await page.screenshot({ path: `.lint-screenshots/slide-${String(n).padStart(2, '0')}.png` })
        }

        errorCount += report.errors.length
        warnCount += report.warns.length

        const status =
            report.errors.length > 0 ? 'FAIL' : report.warns.length > 0 ? 'WARN' : 'PASS'
        console.log(
            `[${status}] Slide ${String(n).padStart(2, '0')} | prose: ${report.stats.proseWords}w, code: ${report.stats.codeLines}L`,
        )
        for (const e of report.errors) console.log(`  ERROR: ${e}`)
        for (const w of report.warns) console.log(`  WARN:  ${w}`)
    }
} finally {
    await browser.close()
    if (serverProc) serverProc.kill()
}

console.log(`\nSummary: ${totalSlides} slides | ${errorCount} error(s), ${warnCount} warning(s)`)
const failed = errorCount > 0 || (STRICT_WARN && warnCount > 0)
process.exit(failed ? 1 : 0)