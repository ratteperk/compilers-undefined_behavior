<template>
  <div class="flex items-stretch">
    <div class="pd-node-edge w-[216px] shrink-0 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[4px] px-3.5 py-2.5 flex flex-col justify-between">
      <div>
        <div class="font-mono text-[10.5px] text-[var(--text-secondary)]">globalEnv <span class="text-[var(--text-muted)]">(boundary=true)</span></div>
        <div class="font-mono text-[12px] text-[var(--text-primary)] mt-1">24 builtins</div>
      </div>
      <div class="pt-2 mt-2 border-t border-[var(--border-hairline)] flex items-center justify-between">
        <span class="pd-tag">root</span>
        <span class="font-mono text-[11px] text-[var(--ok)]">EnvClearGuard</span>
      </div>
    </div>

    <div class="w-[64px] shrink-0 flex flex-col items-center justify-center">
      <svg viewBox="0 0 42 10" class="w-[40px] h-[10px]">
        <path d="M 41 5 H 3 M 7 1.5 L 2.5 5 L 7 8.5" fill="none" stroke="var(--border-strong)" stroke-width="1.25" stroke-linecap="square" />
      </svg>
      <span class="font-mono text-[11px] text-[var(--text-muted)] mt-1">parent</span>
    </div>

    <div class="pd-node-edge w-[236px] shrink-0 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[4px] px-3.5 py-2.5 flex flex-col justify-between">
      <div>
        <div class="font-mono text-[10.5px] text-[var(--text-primary)]">prog frame <span class="text-[var(--text-muted)]">(boundary=false)</span></div>
        <div class="font-mono text-[12px] text-[var(--text-secondary)] mt-1">a = 1 &middot; test = &lt;func&gt;</div>
      </div>
      <div class="pt-2 mt-2 border-t border-[var(--border-hairline)] flex items-center justify-between">
        <span class="pd-tag">mutates up</span>
        <span class="font-mono text-[11px] text-[var(--accent)]">prog returns 1</span>
      </div>
    </div>

    <div class="w-[106px] shrink-0 flex flex-col items-center justify-center px-1.5">
      <span class="font-mono text-[11px] text-[var(--err)] mb-1">capturedEnv</span>
      <svg viewBox="0 0 86 22" class="w-[84px] h-[22px]">
        <line x1="18" y1="1" x2="18" y2="21" stroke="var(--err)" stroke-width="2" />
        <path d="M 84 11 H 24 M 28 7.5 L 23 11 L 28 14.5" fill="none" stroke="var(--err)" stroke-width="1.25" stroke-linecap="square" />
      </svg>
      <span class="font-mono text-[11px] text-[var(--err)] mt-1">stops setq</span>
    </div>

    <div
      class="pd-node-edge flex-1 bg-[var(--bg-surface)] border rounded-[4px] px-4 py-2.5 flex flex-col justify-between"
      style="border-color: color-mix(in srgb, var(--accent) 50%, transparent)"
    >
      <div>
        <div class="font-mono text-[10.5px] text-[var(--accent)]">test() frame <span class="text-[var(--text-muted)]">(boundary=true)</span></div>
        <div class="font-mono text-[12px] text-[var(--text-primary)] mt-1">(setq a 2) &rarr; shadow a = 2</div>
      </div>
      <div class="pt-2 mt-2 border-t border-[var(--border-hairline)] flex items-center justify-between">
        <span class="pd-tag accent">local only</span>
        <span class="font-mono text-[11px] text-[var(--text-muted)]">no leak</span>
      </div>
    </div>
  </div>
</template>