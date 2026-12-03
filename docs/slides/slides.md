---
theme: ./theme
layout: cover
title: Language F — Compiler & Interpreter
colorSchema: dark
lineNumbers: false
exportFilename: team-undefined-behavior-f
export:
  format: pdf
  dark: true
  withClicks: false
themeConfig:
  venue: Innopolis · Compilers Final Project
  stack: C++17 · GNU Bison · Native CLI
  footer: Team Undefined Behavior · Language F
  stages:
    - id: lex
      label: LEX
    - id: parse
      label: PARSE
    - id: sema
      label: SEMA
    - id: opt
      label: OPT
    - id: run
      label: RUN
kicker: Team Undefined Behavior
---

<!-- ==================== SLIDE 1: COVER ==================== -->

<h1 class="text-[44px] font-semibold tracking-[-0.04em] leading-[1.05] text-[var(--text-primary)] mb-4">
  Language F Compiler<br/>&amp; Tree-Walking Interpreter
</h1>

<p class="text-[15.5px] text-[var(--text-secondary)] max-w-[490px] leading-relaxed">
  A C++17 compiler and interpreter for F: UTF-8 lexer, Bison parser,
  static checker, AST optimizer, and closures with <code class="text-[var(--accent)]">eval</code>.
</p>

::right::

<div class="spec-label">Closure + <code>eval</code> &middot; Test 29</div>

```f
(func makeEvalAdder (n)
  (eval '(lambda (x) (plus n x))))

(setq add5 (makeEvalAdder 5))
(add5 7)
// -> 12
```

::bottom::

<div class="col-span-6">
  <div class="spec-label">Team Members</div>
  <div class="text-[var(--text-primary)] font-medium">
    Stepan Peredereev &middot; Zagir Latypov &middot; Nikita Zelenov
  </div>
</div>
<div class="col-span-6 text-right">
  <div class="spec-label">Repository (Public)</div>
  <div class="font-mono text-[12.5px] text-[var(--accent)]">
    github.com/ratteperk/compilers-undefined_behavior
  </div>
</div>

---
layout: grid-band
eyebrow: Problem & Scope
heading: Compile & execute Language F
fig: SEC 00
---

<!-- ==================== SLIDE 2: TASK DESCRIPTION ==================== -->

<div class="mt-2 flex flex-col gap-7">
<div class="spec-matrix grid-cols-3">
  <div class="py-5 pr-5">
    <div class="spec-label">Source Language</div>
    <div class="text-[15.5px] font-medium text-[var(--text-primary)]">Language F</div>
    <div class="text-[12.5px] text-[var(--text-secondary)] mt-1.5">Dynamic S-expr, 9 forms, 24 builtins</div>
  </div>
  <div class="py-5 px-5">
    <div class="spec-label">Spec Challenge</div>
    <div class="text-[15.5px] font-medium text-[var(--text-primary)]">Incomplete EBNF</div>
    <div class="text-[12.5px] text-[var(--text-secondary)] mt-1.5">Contradictory scoping &amp; missing rules</div>
  </div>
  <div class="py-5 pl-5">
    <div class="spec-label text-[var(--accent)]!">Goal</div>
    <div class="text-[15.5px] font-medium text-[var(--text-primary)]">Check, Fold &amp; Run</div>
    <div class="text-[12.5px] text-[var(--text-secondary)] mt-1.5">Valid AST output or live execution</div>
  </div>
</div>

<div class="grid grid-cols-2 gap-8">
  <div>
    <div class="spec-label">Static Safety &amp; Optimization</div>
    <div class="text-[14.5px] text-[var(--text-secondary)] leading-relaxed">
      Catch scope, type, and div-by-zero errors before running, then fold pure subtrees to a fixed point using <span class="font-mono text-[var(--accent)]">AST = IR</span>.
    </div>
  </div>
  <div>
    <div class="spec-label">Spec Hardening &amp; Runtime</div>
    <div class="text-[14.5px] text-[var(--text-secondary)] leading-relaxed">
      Resolve prose vs grammar conflicts and execute first-class closures with <span class="font-mono text-[var(--accent)]">live eval</span> in caller scope.
    </div>
  </div>
</div>

<div class="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[11.5px] text-[var(--text-muted)]">
  <span>Homoiconic code &amp; lists</span>
  <span>Lexical closures &middot; Mutual recursion</span>
</div>
</div>

---
layout: grid-band
eyebrow: Architecture
heading: 5 stages, 1 binary, zero runtime deps
fig: SYS 01
---

<!-- ==================== SLIDE 3: ARCHITECTURE ==================== -->

<div class="flex flex-col gap-6">
<div class="spec-matrix grid-cols-3">
  <div class="py-3.5 pr-5">
    <div class="spec-label">Stack</div>
    <div class="text-[15px] font-medium text-[var(--text-primary)]">C++17 &middot; Bison &middot; Task</div>
    <div class="text-[12.5px] text-[var(--text-secondary)] mt-1">Zero external deps</div>
  </div>
  <div class="py-3.5 px-5">
    <div class="spec-label">Binaries (POSIX CLI)</div>
    <div class="text-[15px] font-medium text-[var(--text-primary)]"><code>fcompiler</code> / <code>f_interpreter</code></div>
    <div class="text-[12.5px] text-[var(--text-secondary)] mt-1"><code>argv[0]</code> enables <code>--run</code></div>
  </div>
  <div class="py-3.5 pl-5">
    <div class="spec-label">CLI Flags</div>
    <div class="font-mono text-[12px] text-[var(--text-primary)] leading-relaxed">
      --lex-only &middot; --parse-only<br/>
      --check-only &middot; --dump-tree &middot; --run
    </div>
  </div>
</div>

<div>
  <div class="spec-label mb-3">Execution Pipeline</div>
  <PipelineDiagram />
</div>
</div>

---
layout: default
eyebrow: lexer.hpp · lexer.cpp
heading: Custom lexer with UTF-8 column tracking
stage: lex
fig: FIG 01
---

<!-- ==================== SLIDE 4: LEXER ==================== -->

<div class="mt-1 flex flex-col gap-4">
<FigureFrame fig="TAPE" label="Token Tape" meta="UTF-8 Column Index">
  <LexerTape class="border-0!" />
</FigureFrame>

<div class="grid grid-cols-[415px_1fr] gap-6 items-start">
<div>
<div class="spec-label">Typed Token &middot; <code>lexer.hpp</code></div>

```cpp
using TokenLiteral = std::variant<
  long long, double, bool, std::monostate
>;
struct Token {
  TokenType type;       // 9 token kinds
  TokenLiteral literal; // parsed eagerly
  int line, column;     // UTF-8 columns
};
```

</div>

<div>
  <div class="spec-label">Malformed Literals &amp; Non-ASCII Diagnostics</div>
  <div class="border-t border-[var(--border-strong)] border-b border-b-[var(--border-strong)] divide-y divide-[var(--border-hairline)]">
  <div class="py-3">
    <div class="flex items-center justify-between mb-1.5">
      <code class="pd-code-chip"><span class="text-[var(--err)] underline decoration-[var(--err)]/70">123abc</span></code>
      <span class="spec-tag err">Malformed literal</span>
    </div>
    <div class="font-mono text-[12px] text-[var(--err)]">
      [line 1:1] Error: Malformed number literal '123abc'
    </div>
  </div>
  <div class="py-3">
    <div class="flex items-center justify-between mb-1.5">
      <code class="pd-code-chip">(setq <span class="text-[var(--warn)] underline decoration-[var(--warn)]/60">п</span>еременная 1)</code>
      <span class="spec-tag warn">ASCII only &middot; 1/word</span>
    </div>
    <div class="font-mono text-[12px] text-[var(--warn)]">
      [line 1:7] Error: Non-ASCII character in 'переменная'
    </div>
  </div>
  </div>
</div>
</div>
</div>

---
layout: split
cols: 400px 1fr
align: stretch
eyebrow: parser.y · ast.hpp
heading: Bison LALR(1) parser & arena-allocated AST
stage: parse
fig: FIG 02
---

<!-- ==================== SLIDE 5: PARSER & AST ==================== -->

<div class="flex flex-col gap-4">
<div>
<div class="spec-label">AST Arena &amp; Node &middot; <code>ast.hpp</code></div>

```cpp
// Pool owns all AST nodes via unique_ptr
enum class Kind {
  Atom, Int, Real, Bool, Null, List
};
struct Node {
  Kind kind; std::string name;
  long long i; double r; bool b;
  std::vector<Node*> items;
};
```

</div>

<div>
<div class="spec-label">Syntax Extensions &middot; <code>parser.y</code></div>

```cpp
Element : ... | QUOTE Element
  { $$ = makeList({quote, $2}); } ;
List : LPAREN Elements RPAREN
     | LPAREN RPAREN ;
```

</div>
</div>

::right::

<FigureFrame fig="AST" label="Expanded AST for '(1 (2 3))" meta="desugared">
  <AstDiagram class="border-0!" />
</FigureFrame>

<div class="mt-auto pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[11.5px] text-[var(--text-muted)]">
  <span>QUOTE desugars at parse time</span>
  <span class="text-[var(--text-secondary)]">ASTContext owns Node* lifetimes</span>
</div>

---
layout: default
eyebrow: analyzer.hpp · symbol_table.cpp
heading: Function hoisting, types & break/return rules
stage: sema
fig: FIG 03
---

<!-- ==================== SLIDE 6: SEMANTIC ANALYSIS ==================== -->

<div class="mt-2 flex flex-col gap-3">
<div class="grid grid-cols-[405px_52px_1fr] items-center">
  <div class="spec-label mb-0">Checked AST Cases</div>
  <div />
  <div class="spec-label mb-0 pl-2">Static Rule &middot; <code>analyzer.cpp</code></div>
</div>

<SemaAnnotator />

<div class="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[11.5px] text-[var(--text-muted)]">
  <span>SymbolTable: scope stack preloaded with 24 builtins</span>
  <span class="text-[var(--text-secondary)]">All checks run before optimization</span>
</div>
</div>

---
layout: default
eyebrow: optimizer.cpp
heading: Fixed-point folding with side-effect guards
stage: opt
fig: FIG 04
---

<!-- ==================== SLIDE 7: AST OPTIMIZER ==================== -->

<div class="mt-2 flex flex-col gap-4">
<div>
  <div class="spec-label">Fixed-Point Folding</div>
  <OptimizerFlow />
</div>

<div>
<div class="spec-label">Where It Intentionally Stops</div>
<div class="grid grid-cols-3 gap-4 border-t border-[var(--border-strong)] pt-3">
<div>

```f spot="setq"
(prog (x) (setq x 0)
  (and false (setq x 1)))
```

<div class="font-mono text-[11px] text-[var(--text-secondary)] mt-2 whitespace-nowrap">
  <span class="text-[var(--err)]">Stopped:</span> <code>!isPure()</code> &middot; <code>collectSetqTargets</code>
</div>
</div>

<div>

```f spot="divide"
(prog (y) (setq y 0)
  (and false (divide 1 y)))
```

<div class="font-mono text-[11px] text-[var(--text-secondary)] mt-2">
  <span class="text-[var(--err)]">Stopped:</span> <code>isGuaranteedBool</code> &amp; runtime div/0
</div>
</div>

<div>

```f spot="plus" kind="warn"
(prog ()
  (func plus (x) x) (plus 2 3))
```

<div class="font-mono text-[11px] text-[var(--text-secondary)] mt-2 whitespace-nowrap">
  <span class="text-[var(--accent)]">Stopped:</span> <code>isShadowed("plus")</code>
</div>
</div>
</div>
</div>
</div>

---
layout: default
eyebrow: value.hpp · env.hpp
heading: Tagged Values, immutable lists & lexical scopes
stage: run
fig: FIG 05
---

<!-- ==================== SLIDE 8: RUNTIME TYPES & SCOPING ==================== -->

<div class="mt-2 flex flex-col gap-4">
<div class="grid grid-cols-2 gap-6 items-start">
<div>
<div class="spec-label">Tagged Data &middot; <code>value.hpp</code></div>

```cpp
using Variant = std::variant<
  NullVal, long long, double, bool,
  Symbol, ListPtr, ClosurePtr, Builtin>;

struct ConsCell { Value head; ListPtr tail; };
```

</div>

<div>
<div class="spec-label">Scope Frame &middot; <code>env.hpp</code></div>

```cpp
struct Env {
  std::unordered_map<std::string, Value> vars;
  std::shared_ptr<Env> parent;
  bool isFunctionBoundary; // func / lambda
};
```

</div>
</div>

<div>
  <div class="spec-label">How <code>setq</code> Stops at Function Boundaries &middot; Test 14</div>
  <EnvChain />
</div>
</div>

---
layout: default
eyebrow: interpreter.cpp
heading: Control-flow signals, closures & live eval
stage: run
fig: FIG 06
---

<!-- ==================== SLIDE 9: EXECUTION & EVAL ==================== -->

<div class="mt-2 flex flex-col gap-4">
<FigureFrame fig="BUS" label="Runtime eval Feedback & Unwind" meta="caller env">
  <EvalLoop class="border-0!" />
</FigureFrame>

<div class="grid grid-cols-[430px_1fr] gap-6 items-start">
<div>
<div class="spec-label">Signals &amp; Apply &middot; <code>interpreter.cpp</code></div>

```cpp
struct ExecResult {
  enum class Signal { Normal, Return, Break };
  Signal signal; Value value; // <= 2048 depth
};
if (b.name == "eval") {
  if (!args[0].isList()) return normal(args[0]);
  return eval(valueToNode(args[0]), env);
}
```

</div>

<div>
<div class="spec-label"><code>eval</code> Runs in Caller Scope</div>

```f
// Edits caller's x -> 15
(prog (x) (setq x 10) (eval '(setq x 15)) x)
// Returns straight out of f -> 7
(func f () (eval '(return 7)) 99)
// Calls cons-ed builtin -> 42
(eval (cons plus '(20 22)))
```

<div class="mt-3 pt-2.5 border-t border-[var(--border-hairline)] text-[12px] text-[var(--text-secondary)]">
  <code>evalAst</code> owns rebuilt nodes &middot; <code>evalConstants</code> keeps <code>cons</code>-ed closures alive.
</div>
</div>
</div>
</div>

---
layout: grid-band
eyebrow: Spec Audit
heading: Fixing gaps & contradictions in the F spec
fig: SPEC 01
---

<!-- ==================== SLIDE 10: SPEC AMBIGUITIES ==================== -->

<table class="pd-table">
  <thead>
    <tr>
      <th class="w-[24%]">Gap</th>
      <th class="w-[42%]">Spec Issue</th>
      <th class="w-[34%]">Our Fix</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="font-medium text-[var(--accent)]"><code>'</code> <span class="text-[var(--text-muted)]">&amp;</span> <code>//</code></td>
      <td class="text-[var(--text-secondary)]">In examples, missing in EBNF</td>
      <td class="text-[var(--text-primary)]">Lexer token + AST desugar</td>
    </tr>
    <tr>
      <td class="font-medium text-[var(--accent)]"><code>()</code> <span class="text-[var(--text-muted)]">&amp;</span> callee expr</td>
      <td class="text-[var(--text-secondary)]"><code>(func f () ...)</code> &amp; <code>((f) x)</code> fail EBNF</td>
      <td class="text-[var(--text-primary)]">Parser + dynamic callee eval</td>
    </tr>
    <tr>
      <td class="font-medium text-[var(--accent)]"><code>setq</code> <span class="text-[var(--text-primary)]">scope</span></td>
      <td class="text-[var(--text-secondary)]">Mutate vs local shadow</td>
      <td class="text-[var(--text-primary)]"><code>prog</code> mutates, <code>fn</code> shadows</td>
    </tr>
    <tr>
      <td class="font-medium text-[var(--accent)]">Mixed math</td>
      <td class="text-[var(--text-secondary)]">No promotion / div rules</td>
      <td class="text-[var(--text-primary)]">Promote <code>Real</code>; checked <code>Int</code></td>
    </tr>
    <tr>
      <td class="font-medium text-[var(--accent)]"><code>head '()</code> <span class="text-[var(--text-muted)]">&amp;</span> <code>equal</code></td>
      <td class="text-[var(--text-secondary)]">Empty list / null undefined</td>
      <td class="text-[var(--text-primary)]"><span class="text-[var(--err)]">Error</span> <span class="text-[var(--text-muted)]">&middot;</span> <code>isnull '() = <span class="text-[var(--f-lit)]">true</span></code></td>
    </tr>
    <tr>
      <td class="font-medium text-[var(--accent)]"><code>return</code> <span class="text-[var(--text-primary)]">value</span></td>
      <td class="text-[var(--text-secondary)]">Interrupts, omits value</td>
      <td class="text-[var(--text-primary)]">Returns evaluated arg</td>
    </tr>
  </tbody>
</table>

---
layout: grid-band
eyebrow: Results
heading: Results, limits & 62 automated tests
fig: VERIFY
---

<!-- ==================== SLIDE 11: RESULTS & LIMITATIONS ==================== -->

<div class="flex flex-col gap-4">
<div class="spec-matrix grid-cols-2">
  <div class="py-3 pr-6">
    <div class="spec-label text-[var(--ok)]!">Done</div>
    <div class="spec-list flex flex-col gap-1.5 text-[13px] text-[var(--text-primary)]">
      <div>UTF-8 lexer, Bison parser, static sema</div>
      <div>Fixed-point AST optimizer (&le;10 passes)</div>
      <div>Lexical closures + live <code>eval</code></div>
    </div>
  </div>
  <div class="py-3 pl-6">
    <div class="spec-label text-[var(--warn)]!">Not Done / Scope</div>
    <div class="spec-list flex flex-col gap-1.5 text-[13px] text-[var(--text-secondary)]">
      <div>ASCII <code>A-Z/a-z</code> only (no Unicode / <code>_</code>)</div>
      <div>AST tree-walker only (no bytecode / LLVM)</div>
      <div><code>eval</code> checked at runtime; max depth <code>2048</code></div>
    </div>
  </div>
</div>

<div class="grid grid-cols-[190px_1fr] gap-6 items-start pt-1">
  <div>
    <div class="spec-label">Total Pass Rate</div>
    <div class="spec-kpi text-[var(--ok)] pt-2">62 / 62</div>
  </div>
  <div>
    <div class="spec-label">Test Suites</div>
    <TestSuiteReport />
  </div>
</div>
</div>

---
layout: grid-band
eyebrow: Team & Demo
heading: Member contributions & live demo
fig: END
---

<!-- ==================== SLIDE 12: CONTRIBUTIONS & DEMO ==================== -->

<div class="flex flex-col gap-4">
<div class="spec-matrix grid-cols-3">
  <div class="py-3.5 pr-5">
    <div class="text-[15px] font-medium text-[var(--text-primary)]">Stepan Peredereev</div>
    <div class="font-mono text-[11px] text-[var(--accent)] mt-1">02 PARSER &middot; 05 RUNTIME</div>
    <div class="text-[12px] text-[var(--text-secondary)] mt-1.5">Bison grammar, ASTContext, Value &amp; Env</div>
  </div>
  <div class="py-3.5 px-5">
    <div class="text-[15px] font-medium text-[var(--text-primary)]">Zagir Latypov</div>
    <div class="font-mono text-[11px] text-[var(--accent)] mt-1">03 SEMA &middot; 04 OPT &middot; eval</div>
    <div class="text-[12px] text-[var(--text-secondary)] mt-1.5">Semantic checks, folding, eval &amp; slides</div>
  </div>
  <div class="py-3.5 pl-5">
    <div class="text-[15px] font-medium text-[var(--text-primary)]">Nikita Zelenov</div>
    <div class="font-mono text-[11px] text-[var(--accent)] mt-1">01 LEXER &middot; Spec &amp; Tests</div>
    <div class="text-[12px] text-[var(--text-secondary)] mt-1.5">UTF-8 lexer, spec fixes, 62 tests &amp; CLI</div>
  </div>
</div>

<div>
<div class="spec-label">Live CLI &amp; Frontend Verification</div>

```bash prompt
task test:lexer && task test:parser   # frontend (33 inputs)
task test && task test:runtime        # 17 sema + 12 opt + 33 runtime
./scripts/demo_optimizer.sh           # before/after AST diffs
echo '(plus 1 (times 2 3))' | ./f_interpreter
```

</div>

<div class="pt-3 border-t border-[var(--border-strong)] flex items-center justify-between">
  <div>
    <div class="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1">
      Live Demo &amp; Source
    </div>
    <div class="text-[16px] font-medium text-[var(--text-primary)]">
      Ask us anything
    </div>
  </div>
  <div class="text-right">
    <div class="font-mono text-[13px] text-[var(--accent)]">
      github.com/ratteperk/compilers-undefined_behavior
    </div>
    <div class="text-[11.5px] text-[var(--text-muted)] mt-0.5">
      Public repository
    </div>
  </div>
</div>
</div>