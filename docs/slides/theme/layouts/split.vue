<script setup lang="ts">
import SlideHeader from '../components/SlideHeader.vue'

withDefaults(
  defineProps<{
    heading?: string
    eyebrow?: string
    stage?: string
    fig?: string
    tag?: string
    cols?: string
    align?: 'start' | 'center' | 'stretch'
  }>(),
  {
    heading: '',
    eyebrow: '',
    stage: 'none',
    fig: '',
    tag: '',
    cols: '1fr 1fr',
    align: 'start',
  },
)
</script>

<template>
  <div class="slidev-layout split">
    <SlideHeader
      v-if="heading"
      :eyebrow="eyebrow"
      :title="heading"
      :stage="stage"
      :fig="fig"
      :tag="tag"
    />
    <div
      class="mt-3 grid gap-6 min-h-0"
      :style="{ gridTemplateColumns: cols, alignItems: align }"
    >
      <div class="min-w-0 flex flex-col h-full">
        <slot />
      </div>
      <div class="min-w-0 flex flex-col h-full">
        <slot name="right" />
      </div>
    </div>
  </div>
</template>