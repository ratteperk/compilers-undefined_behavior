<template>
  <div class="flex flex-col gap-5">
    <div class="relative w-[900px]">
      <!-- Single-row headers connected directly by tensioned arrows -->
      <div class="relative h-[22px] font-mono text-[11px] flex items-center">
        <svg viewBox="0 0 900 22" class="absolute inset-0 w-full h-full pointer-events-none">
          <!-- 01 -> 02 (76..186) -->
          <path d="M 76 11 H 104 M 158 11 H 184 M 180 7.5 L 185 11 L 180 14.5" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-linecap="square" />
          <!-- 02 -> 03 (279..388) -->
          <path d="M 279 11 H 312 M 355 11 H 386 M 382 7.5 L 387 11 L 382 14.5" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-linecap="square" />
          <!-- 03 -> 04 (468..580) -->
          <path d="M 468 11 H 496 M 552 11 H 578 M 574 7.5 L 579 11 L 574 14.5" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-linecap="square" />
          <!-- 04 -> 05 (653..764) -->
          <path d="M 653 11 H 684 M 734 11 H 762 M 758 7.5 L 763 11 L 758 14.5" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-linecap="square" />
        </svg>

        <span class="absolute left-0 text-[var(--text-muted)] whitespace-nowrap">01 &middot; LEXER</span>
        <span class="absolute left-[131px] -translate-x-1/2 font-mono text-[10.5px] text-[var(--accent)] whitespace-nowrap">Token[]</span>

        <span class="absolute left-[196px] text-[var(--text-muted)] whitespace-nowrap">02 &middot; PARSER</span>
        <span class="absolute left-[333px] -translate-x-1/2 font-mono text-[10.5px] text-[var(--accent)] whitespace-nowrap">Node*</span>

        <span class="absolute left-[398px] text-[var(--text-muted)] whitespace-nowrap">03 &middot; SEMA</span>
        <span class="absolute left-[524px] -translate-x-1/2 font-mono text-[10.5px] text-[var(--accent)] whitespace-nowrap">AST=IR</span>

        <span class="absolute left-[590px] text-[var(--text-muted)] whitespace-nowrap">04 &middot; OPT</span>
        <span class="absolute left-[709px] -translate-x-1/2 font-mono text-[10.5px] text-[var(--accent)] whitespace-nowrap">folded</span>

        <span class="absolute left-[774px] text-[var(--text-muted)] whitespace-nowrap">05 &middot; RUNTIME</span>
      </div>

      <!-- Stage descriptions cleanly aligned below each label -->
      <div class="relative h-[46px] mt-2">
        <div class="absolute left-0 top-0">
          <div class="text-[14px] font-medium text-[var(--text-primary)] whitespace-nowrap">Hand-written</div>
          <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-1 whitespace-nowrap">UTF-8 &middot; ASCII</div>
        </div>
        <div class="absolute left-[196px] top-0">
          <div class="text-[14px] font-medium text-[var(--text-primary)] whitespace-nowrap">Bison LALR(1)</div>
          <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-1 whitespace-nowrap">ASTContext</div>
        </div>
        <div class="absolute left-[398px] top-0">
          <div class="text-[14px] font-medium text-[var(--text-primary)] whitespace-nowrap">Analyzer</div>
          <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-1 whitespace-nowrap">Scopes &middot; checks</div>
        </div>
        <div class="absolute left-[590px] top-0">
          <div class="text-[14px] font-medium text-[var(--text-primary)] whitespace-nowrap">Fixed-Point</div>
          <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-1 whitespace-nowrap">&le;10 passes</div>
        </div>
        <div class="absolute left-[774px] top-0">
          <div class="text-[14px] font-medium text-[var(--text-primary)] whitespace-nowrap">Tree-Walker</div>
          <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-1 whitespace-nowrap">Value &middot; Env</div>
        </div>
      </div>
    </div>

    <div class="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[11.5px] text-[var(--text-muted)]">
      <span>IN: <span class="text-[var(--text-primary)]">std::string source</span></span>
      <span>AST is the IR &middot; default prints AST &middot; --run executes</span>
      <span class="text-[var(--ok)]">OUT: ExecResult / stdout</span>
    </div>
  </div>
</template>