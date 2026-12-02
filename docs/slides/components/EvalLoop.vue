<template>
  <div class="pd-dot-grid rounded-[6px] px-3 pt-3 pb-2.5 flex flex-col">
    <div class="flex items-stretch">
      <div class="pd-node-edge w-[186px] shrink-0 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[4px] py-2 px-2.5 text-center">
        <div class="font-mono text-[12px] text-[var(--text-primary)]">ConsCell list</div>
        <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">(cons plus '(20 22))</div>
      </div>

      <div class="w-[42px] shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 32 10" class="w-[30px] h-[10px]">
          <path d="M 1 5 H 29 M 25 1.5 L 29.5 5 L 25 8.5" fill="none" stroke="var(--border-strong)" stroke-width="1.25" stroke-linecap="square" />
        </svg>
      </div>

      <div
        class="pd-node-edge w-[202px] shrink-0 bg-[var(--bg-surface)] border rounded-[4px] py-2 px-2.5 text-center"
        style="border-color: color-mix(in srgb, var(--accent) 55%, transparent)"
      >
        <div class="font-mono text-[12px] text-[var(--accent)]">valueToNode()</div>
        <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">evalAst + evalConstants</div>
      </div>

      <div class="w-[42px] shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 32 10" class="w-[30px] h-[10px]">
          <path d="M 1 5 H 29 M 25 1.5 L 29.5 5 L 25 8.5" fill="none" stroke="var(--border-strong)" stroke-width="1.25" stroke-linecap="square" />
        </svg>
      </div>

      <div class="pd-node-edge w-[186px] shrink-0 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[4px] py-2 px-2.5 text-center">
        <div class="font-mono text-[12px] text-[var(--text-primary)]">eval(node, env)</div>
        <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">runs in caller scope</div>
      </div>

      <div class="w-[42px] shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 32 10" class="w-[30px] h-[10px]">
          <path d="M 1 5 H 29 M 25 1.5 L 29.5 5 L 25 8.5" fill="none" stroke="var(--border-strong)" stroke-width="1.25" stroke-linecap="square" />
        </svg>
      </div>

      <div class="pd-node-edge flex-1 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[4px] py-2 px-2.5 text-center">
        <div class="font-mono text-[12px] text-[var(--text-primary)]">ExecResult</div>
        <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">Normal | Return | Break</div>
      </div>
    </div>

    <div class="relative h-[34px]">
      <svg viewBox="0 0 874 34" class="absolute inset-0 w-full h-full pointer-events-none">
        <path
          d="M 787 0 V 20 H 93 V 3 M 89 8 L 93 2.5 L 97 8"
          fill="none"
          stroke="var(--accent)"
          stroke-width="1.25"
          stroke-dasharray="4 2.5"
          stroke-linecap="square"
        />
      </svg>
      <span class="absolute left-1/2 -translate-x-1/2 top-[12px] px-3 bg-[var(--bg-canvas)] font-mono text-[11px] text-[var(--accent)] whitespace-nowrap">
        Return / Break signal propagates straight out of caller
      </span>
    </div>
  </div>
</template>