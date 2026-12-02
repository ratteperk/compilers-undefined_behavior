<template>
  <div class="flex flex-col gap-3">
    <div class="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[6px] divide-y divide-[var(--border-hairline)]">
      <div class="px-4 py-2.5 grid grid-cols-[96px_1fr_210px] items-center">
        <span class="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">Input</span>
        <pre class="pd-line-pre text-[12.5px]!">(plus 1 (cond <span class="px-1 rounded-[3px] text-[var(--accent)]" style="background: color-mix(in srgb, var(--accent) 14%, transparent)">(equal 1 1)</span> 2 3))</pre>
        <span class="font-mono text-[11px] text-[var(--text-muted)] text-right">initial AST</span>
      </div>

      <div class="px-4 py-2.5 grid grid-cols-[96px_1fr_210px] items-center">
        <span class="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">Pass 1</span>
        <pre class="pd-line-pre text-[12.5px]!">(plus 1 <span class="px-1 rounded-[3px] text-[var(--accent)]" style="background: color-mix(in srgb, var(--accent) 14%, transparent)">(cond true 2 3)</span>)</pre>
        <span class="font-mono text-[11.5px] text-[var(--accent)] text-right">foldBuiltin</span>
      </div>

      <div class="px-4 py-2.5 grid grid-cols-[96px_1fr_210px] items-center">
        <span class="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">Pass 2</span>
        <pre class="pd-line-pre text-[12.5px]!"><span class="px-1 rounded-[3px] text-[var(--accent)]" style="background: color-mix(in srgb, var(--accent) 14%, transparent)">(plus 1 2)</span></pre>
        <span class="font-mono text-[11.5px] text-[var(--accent)] text-right">cond(true)</span>
      </div>

      <div class="px-4 py-2.5 grid grid-cols-[96px_1fr_210px] items-center">
        <span class="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ok)]">Pass 3</span>
        <pre class="pd-line-pre text-[13px]! font-medium"><span class="text-[var(--ok)]">3</span></pre>
        <span class="font-mono text-[11.5px] text-[var(--ok)] text-right">foldBuiltin &middot; Fixed point</span>
      </div>
    </div>

    <div class="pt-1 flex items-center justify-between text-[12px] text-[var(--text-secondary)]">
      <span>Also drops <code>while false</code>, unreachable code after <code>return</code> (keeps <code>func</code>), and folds <code>head/tail/cons</code>.</span>
      <span class="font-mono text-[11px] text-[var(--text-muted)] shrink-0 ml-3">&le;10 passes</span>
    </div>
  </div>
</template>