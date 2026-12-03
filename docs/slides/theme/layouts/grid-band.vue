<script setup lang="ts">
import SlideHeader from '../components/SlideHeader.vue'

withDefaults(
  defineProps<{
    heading?: string
    eyebrow?: string
    stage?: string
    fig?: string
    tag?: string
  }>(),
  { heading: '', eyebrow: '', stage: 'none', fig: '', tag: '' },
)
</script>

<template>
  <div class="slidev-layout grid-band">
    <SlideHeader
      v-if="heading"
      :eyebrow="eyebrow"
      :title="heading"
      :stage="stage"
      :fig="fig"
      :tag="tag"
    />
    <div class="mt-3 flex-1 flex flex-col gap-5 min-h-0">
      <slot />
    </div>
  </div>
</template>