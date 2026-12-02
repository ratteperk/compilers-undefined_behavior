import { defineShikiSetup } from '@slidev/types'

const languageF = {
    name: 'f',
    aliases: ['lang-f'],
    scopeName: 'source.f',
    patterns: [
        { include: '#comment' },
        { include: '#func-decl' },
        { include: '#quote' },
        { include: '#number' },
        { include: '#boolean-null' },
        { include: '#special-form' },
        { include: '#builtin' },
        { include: '#paren' },
    ],
    repository: {
        comment: { name: 'comment.line.double-slash.f', match: '//.*$' },
        'func-decl': {
            match: '(?<![A-Za-z0-9])(func)\\s+([A-Za-z][A-Za-z0-9]*)',
            captures: {
                1: { name: 'keyword.control.f' },
                2: { name: 'entity.name.function.f' },
            },
        },
        quote: { name: 'keyword.operator.quote.f', match: "'" },
        number: { name: 'constant.numeric.f', match: '(?<![A-Za-z0-9])[+-]?\\d+(?:\\.\\d+)?(?![A-Za-z0-9])' },
        'boolean-null': { name: 'constant.language.f', match: '(?<![A-Za-z0-9])(?:true|false|null)(?![A-Za-z0-9])' },
        'special-form': {
            name: 'keyword.control.f',
            match: '(?<![A-Za-z0-9])(?:quote|setq|func|lambda|prog|cond|while|return|break)(?![A-Za-z0-9])',
        },
        builtin: {
            name: 'support.function.builtin.f',
            match: '(?<![A-Za-z0-9])(?:plus|minus|times|divide|equal|nonequal|less|lesseq|greater|greatereq|and|or|xor|not|head|tail|cons|isint|isreal|isbool|isnull|isatom|islist|eval)(?![A-Za-z0-9])',
        },
        paren: { name: 'punctuation.paren.f', match: '[()]' },
    },
}

const F_SPECIAL = new Set([
    'quote', 'setq', 'func', 'lambda', 'prog', 'cond', 'while', 'return', 'break',
])
const F_BUILTIN = new Set([
    'plus', 'minus', 'times', 'divide', 'equal', 'nonequal', 'less', 'lesseq',
    'greater', 'greatereq', 'and', 'or', 'xor', 'not', 'head', 'tail', 'cons',
    'isint', 'isreal', 'isbool', 'isnull', 'isatom', 'islist', 'eval',
])
const CPP_PRIM_TOKENS = new Set(['long', 'double', 'bool', 'int'])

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

export default defineShikiSetup(() => {
    return {
        themes: {
            dark: 'vesper',
            light: 'min-light',
        },
        langs: ['cpp', 'bash', 'lisp', languageF as any],
        transformers: [
            {
                name: 'f-and-cpp-craft',
                line(node) {
                    if (textOf(node).trimStart().startsWith('//')) {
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

                    if (lang === 'cpp') {
                        let lineNo = 0
                        for (const line of hast.children ?? []) {
                            if (line.type !== 'element') continue
                            lineNo++
                            if (focusLines && focusLines.has(lineNo)) {
                                addClass(line, 'pd-cpp-focus')
                            }
                            let inComment = false
                            const visitCpp = (node: any) => {
                                if (!Array.isArray(node.children)) return
                                const next: any[] = []
                                for (const child of node.children) {
                                    if (child.type !== 'text') {
                                        if (!inComment) {
                                            const txt = textOf(child).trim()
                                            if (txt.startsWith('//')) inComment = true
                                            else if (CPP_PRIM_TOKENS.has(txt)) addClass(child, 'pd-cpp-prim')
                                        }
                                        visitCpp(child)
                                        next.push(child)
                                        continue
                                    }
                                    const val: string = child.value ?? ''
                                    if (inComment) {
                                        next.push(child)
                                        continue
                                    }
                                    const cIdx = val.indexOf('//')
                                    if (cIdx !== -1) {
                                        if (cIdx > 0) next.push({ type: 'text', value: val.slice(0, cIdx) })
                                        inComment = true
                                        next.push({
                                            type: 'element',
                                            tagName: 'span',
                                            properties: { class: 'pd-f-comment' },
                                            children: [{ type: 'text', value: val.slice(cIdx) }],
                                        })
                                    } else {
                                        next.push(child)
                                    }
                                }
                                node.children = next
                            }
                            visitCpp(line)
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
                                    nextChildren.push({
                                        type: 'element',
                                        tagName: 'span',
                                        properties: { class: 'pd-f-comment' },
                                        children: [{ type: 'text', value: commentPart }],
                                    })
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