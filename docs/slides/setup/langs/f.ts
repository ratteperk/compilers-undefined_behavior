export const F_SPECIAL = new Set([
    'quote', 'setq', 'func', 'lambda', 'prog', 'cond', 'while', 'return', 'break',
])

export const F_BUILTIN = new Set([
    'plus', 'minus', 'times', 'divide', 'equal', 'nonequal', 'less', 'lesseq',
    'greater', 'greatereq', 'and', 'or', 'xor', 'not', 'head', 'tail', 'cons',
    'isint', 'isreal', 'isbool', 'isnull', 'isatom', 'islist', 'eval',
])

export const languageF = {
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
        number: {
            name: 'constant.numeric.f',
            match: '(?<![A-Za-z0-9])[+-]?\\d+(?:\\.\\d+)?(?![A-Za-z0-9])',
        },
        'boolean-null': {
            name: 'constant.language.f',
            match: '(?<![A-Za-z0-9])(?:true|false|null)(?![A-Za-z0-9])',
        },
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