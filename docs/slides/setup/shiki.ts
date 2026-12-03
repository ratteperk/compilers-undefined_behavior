import { defineShikiSetup } from '@slidev/types'
import { F_BUILTIN, F_SPECIAL, languageF } from './langs/f'

const specCodeTheme = {
    name: 'spec-code',
    bg: '#151513',
    fg: '#efede8',
    settings: [
        {
            scope: ['comment', 'punctuation.definition.comment'],
            settings: { foreground: 'var(--text-muted)' },
        },
        {
            scope: ['keyword', 'storage.type', 'storage.modifier', 'keyword.operator'],
            settings: { foreground: 'var(--code-kw)' },
        },
        {
            scope: ['entity.name.type', 'entity.name.function', 'support.type', 'support.class', 'support.function'],
            settings: { foreground: 'var(--code-fn)' },
        },
        {
            scope: ['string', 'constant.numeric', 'constant.language', 'constant.character'],
            settings: { foreground: 'var(--code-lit)' },
        },
        {
            scope: ['punctuation'],
            settings: { foreground: 'var(--text-secondary)' },
        },
        {
            scope: ['variable', 'entity.name.variable'],
            settings: { foreground: 'var(--text-primary)' },
        },
    ],
}

function textOf(node: any): string {
    if (!node) return ''
    if (node.type === 'text') return node.value ?? ''
    if (Array.isArray(node.children)) return node.children.map(textOf).join('')
    return ''
}

function addClass(node: any, cls: string) {
    const existing = node.properties?.class
    node.properties = node.properties ?? {}
    node.properties.class = Array.isArray(existing)
        ? [...existing, cls]
        : `${existing ?? ''} ${cls}`.trim()
}

function splitHashComments(node: any, prefix: string, inCommentRef: { value: boolean }) {
    if (!Array.isArray(node.children)) return
    const next: any[] = []
    for (const child of node.children) {
        if (child.type !== 'text') {
            if (!inCommentRef.value && textOf(child).trim().startsWith(prefix)) {
                inCommentRef.value = true
                addClass(child, 'pd-f-comment')
            } else {
                splitHashComments(child, prefix, inCommentRef)
            }
            next.push(child)
            continue
        }
        const val: string = child.value ?? ''
        if (inCommentRef.value) {
            next.push({
                type: 'element',
                tagName: 'span',
                properties: { class: 'pd-f-comment' },
                children: [{ type: 'text', value: val }],
            })
            continue
        }
        const idx = val.indexOf(prefix)
        if (idx !== -1) {
            if (idx > 0) next.push({ type: 'text', value: val.slice(0, idx) })
            inCommentRef.value = true
            next.push({
                type: 'element',
                tagName: 'span',
                properties: { class: 'pd-f-comment' },
                children: [{ type: 'text', value: val.slice(idx) }],
            })
        } else {
            next.push(child)
        }
    }
    node.children = next
}

export default defineShikiSetup(() => {
    return {
        themes: {
            dark: specCodeTheme as any,
            light: specCodeTheme as any,
        },
        langs: ['cpp', 'bash', 'sh', 'lisp', languageF as any],
        transformers: [
            {
                name: 'spec-code-craft',
                pre(node) {
                    const metaRaw: string = (this.options as any)?.meta?.__raw ?? ''
                    const lang = this.options?.lang
                    if (lang) {
                        node.properties['data-lang'] = lang === 'lang-f' ? 'f' : lang
                    }
                    if (metaRaw.includes('prompt')) {
                        addClass(node, 'spec-tty')
                    }
                },
                line(node) {
                    const trimmed = textOf(node).trimStart()
                    if (trimmed.startsWith('//') || trimmed.startsWith('# ')) {
                        addClass(node, 'pd-f-comment')
                    }
                },
                code(hast) {
                    const lang = this.options?.lang
                    const metaRaw: string = (this.options as any)?.meta?.__raw ?? ''
                    const spotMatch = metaRaw.match(/spot="([^"]+)"/)
                    const spotToken = spotMatch ? spotMatch[1] : null
                    const spotKind = metaRaw.includes('kind="warn"') ? 'pd-spot-warn' : 'pd-spot-err'
                    const focusMatch = metaRaw.match(/focus="([0-9,]+)"/)
                    const focusLines = focusMatch
                        ? new Set(focusMatch[1].split(',').map((n) => Number(n.trim())))
                        : null

                    if (lang === 'bash' || lang === 'sh') {
                        for (const line of hast.children ?? []) {
                            if (line.type !== 'element') continue
                            splitHashComments(line, '#', { value: false })
                        }
                        return
                    }

                    if (lang === 'cpp') {
                        let lineNo = 0
                        for (const line of hast.children ?? []) {
                            if (line.type !== 'element') continue
                            lineNo++
                            if (focusLines && focusLines.has(lineNo)) {
                                addClass(line, 'pd-cpp-focus')
                            }
                        }
                        return
                    }

                    if (lang !== 'f' && lang !== 'lang-f') return

                    let depth = 0
                    const fTokRegex = /('|[()]|[+-]?\d+(?:\.\d+)?|[A-Za-z][A-Za-z0-9]*)/g

                    for (const line of hast.children ?? []) {
                        if (line.type !== 'element') continue
                        let inComment = false
                        let prevWord = ''

                        const visitF = (parent: any) => {
                            if (!Array.isArray(parent.children)) return
                            const nextChildren: any[] = []

                            for (const child of parent.children) {
                                if (child.type !== 'text') {
                                    visitF(child)
                                    nextChildren.push(child)
                                    continue
                                }

                                const val: string = child.value ?? ''
                                if (inComment) {
                                    nextChildren.push(child)
                                    continue
                                }

                                const commentIdx = val.indexOf('//')
                                const codePart = commentIdx === -1 ? val : val.slice(0, commentIdx)
                                const commentPart = commentIdx === -1 ? '' : val.slice(commentIdx)

                                if (codePart) {
                                    let lastIdx = 0
                                    fTokRegex.lastIndex = 0
                                    let m: RegExpExecArray | null
                                    while ((m = fTokRegex.exec(codePart)) !== null) {
                                        if (m.index > lastIdx) {
                                            nextChildren.push({ type: 'text', value: codePart.slice(lastIdx, m.index) })
                                        }
                                        const tok = m[1]
                                        let cls = ''

                                        if (tok === '(') {
                                            cls = `pd-paren pd-paren-${depth % 4}`
                                            depth++
                                            prevWord = ''
                                        } else if (tok === ')') {
                                            depth = Math.max(0, depth - 1)
                                            cls = `pd-paren pd-paren-${depth % 4}`
                                            prevWord = ''
                                        } else if (tok === "'") {
                                            cls = 'pd-f-kw'
                                            prevWord = "'"
                                        } else if (/^[+-]?\d/.test(tok) || tok === 'true' || tok === 'false' || tok === 'null') {
                                            cls = 'pd-f-lit'
                                            prevWord = tok
                                        } else if (F_SPECIAL.has(tok)) {
                                            cls = 'pd-f-kw'
                                            prevWord = tok
                                        } else if (F_BUILTIN.has(tok) && prevWord !== 'func') {
                                            cls = 'pd-f-builtin'
                                            prevWord = tok
                                        } else {
                                            cls = 'pd-f-var'
                                            prevWord = tok
                                        }

                                        if (spotToken && tok === spotToken) {
                                            cls = `${cls} ${spotKind}`.trim()
                                        }

                                        nextChildren.push({
                                            type: 'element',
                                            tagName: 'span',
                                            properties: { class: cls },
                                            children: [{ type: 'text', value: tok }],
                                        })
                                        lastIdx = fTokRegex.lastIndex
                                    }
                                    if (lastIdx < codePart.length) {
                                        nextChildren.push({ type: 'text', value: codePart.slice(lastIdx) })
                                    }
                                }

                                if (commentPart) {
                                    inComment = true
                                    const resMatch = commentPart.match(/^(\/\/.*?\s?)(->\s.+)$/)
                                    if (resMatch) {
                                        nextChildren.push({
                                            type: 'element',
                                            tagName: 'span',
                                            properties: { class: 'pd-f-comment' },
                                            children: [{ type: 'text', value: resMatch[1] }],
                                        })
                                        nextChildren.push({
                                            type: 'element',
                                            tagName: 'span',
                                            properties: { class: 'pd-f-result' },
                                            children: [{ type: 'text', value: resMatch[2] }],
                                        })
                                    } else {
                                        nextChildren.push({
                                            type: 'element',
                                            tagName: 'span',
                                            properties: { class: 'pd-f-comment' },
                                            children: [{ type: 'text', value: commentPart }],
                                        })
                                    }
                                }
                            }

                            parent.children = nextChildren
                        }

                        visitF(line)
                    }
                },
            },
        ],
    }
})