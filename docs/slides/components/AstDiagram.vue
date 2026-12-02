<template>
  <div class="pd-dot-grid rounded-[6px] py-4 px-3">
    <div class="relative w-[444px] h-[204px] mx-auto select-none font-mono text-[11.5px]">
      <svg viewBox="0 0 444 204" class="absolute inset-0 w-full h-full pointer-events-none">
        <path d="M 195 32 C 195 47, 94 45, 94 60" fill="none" stroke="var(--border-strong)" stroke-width="1.3" />
        <path d="M 195 32 C 195 47, 298 45, 298 60" fill="none" stroke="var(--border-strong)" stroke-width="1.3" />
        <path d="M 298 86 C 298 101, 212 99, 212 114" fill="none" stroke="var(--border-strong)" stroke-width="1.3" />
        <path d="M 298 86 C 298 101, 366 99, 366 114" fill="none" stroke="var(--border-strong)" stroke-width="1.3" />
        <path d="M 366 140 C 366 155, 316 153, 316 168" fill="none" stroke="var(--border-strong)" stroke-width="1.3" />
        <path d="M 366 140 C 366 155, 412 153, 412 168" fill="none" stroke="var(--border-strong)" stroke-width="1.3" />

        <!-- Hollow pins on parent outputs and child inputs (none below leaf bottoms) -->
        <circle cx="195" cy="32" r="2.5" fill="var(--bg-canvas)" stroke="var(--accent)" stroke-width="1.3" />
        <circle cx="94" cy="60" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.2" />
        <circle cx="298" cy="60" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.2" />
        <circle cx="298" cy="86" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.2" />
        <circle cx="212" cy="114" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.2" />
        <circle cx="366" cy="114" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.2" />
        <circle cx="366" cy="140" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.2" />
        <circle cx="316" cy="168" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.2" />
        <circle cx="412" cy="168" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.2" />
      </svg>

      <div
        class="pd-node-edge absolute left-[195px] -translate-x-1/2 top-[6px] h-[26px] flex items-center px-3 rounded-[4px] bg-[var(--bg-surface)] border text-[var(--text-primary)] whitespace-nowrap"
        style="border-color: color-mix(in srgb, var(--accent) 55%, transparent)"
      >
        List (2)
      </div>

      <span class="absolute left-[144px] -translate-x-1/2 top-[38px] px-1 bg-[var(--bg-canvas)] text-[10.5px] text-[var(--text-muted)] leading-none">items[0]</span>
      <span class="absolute left-[247px] -translate-x-1/2 top-[38px] px-1 bg-[var(--bg-canvas)] text-[10.5px] text-[var(--text-muted)] leading-none">items[1]</span>

      <div class="pd-node-edge absolute left-[94px] -translate-x-1/2 top-[60px] h-[26px] flex items-center px-3 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--accent)] whitespace-nowrap">
        Atom "quote"
      </div>
      <div class="pd-node-edge absolute left-[298px] -translate-x-1/2 top-[60px] h-[26px] flex items-center px-3 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] whitespace-nowrap">
        List (2)
      </div>

      <div class="pd-node-edge absolute left-[212px] -translate-x-1/2 top-[114px] h-[26px] flex items-center px-3 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--f-lit)] whitespace-nowrap">
        Int 1
      </div>
      <div class="pd-node-edge absolute left-[366px] -translate-x-1/2 top-[114px] h-[26px] flex items-center px-3 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] whitespace-nowrap">
        List (2)
      </div>

      <div class="pd-node-edge absolute left-[316px] -translate-x-1/2 top-[168px] h-[26px] flex items-center px-3 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--f-lit)] whitespace-nowrap">
        Int 2
      </div>
      <div class="pd-node-edge absolute left-[412px] -translate-x-1/2 top-[168px] h-[26px] flex items-center px-3 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--f-lit)] whitespace-nowrap">
        Int 3
      </div>
    </div>
  </div>
</template>