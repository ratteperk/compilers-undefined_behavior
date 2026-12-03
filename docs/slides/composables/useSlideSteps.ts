import { computed, onUnmounted, ref, toValue, useId, watch, type MaybeRefOrGetter } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

export interface UseSlideStepsOptions {
    printStep?: MaybeRefOrGetter<number>
}

export function useSlideSteps(
    maxStep: MaybeRefOrGetter<number>,
    options: UseSlideStepsOptions = {},
) {
    const { $clicks, $clicksContext } = useSlideContext()
    const { isPrintMode } = useNav()
    const id = `slide-step-${useId()}`

    const max = computed(() => Math.max(0, toValue(maxStep)))
    const printAt = computed(() =>
        options.printStep !== undefined ? toValue(options.printStep) : max.value,
    )

    if (typeof $clicksContext?.register === 'function') {
        $clicksContext.register(id, { delta: 0, max: max.value })
        watch(max, (nextMax) => {
            $clicksContext.register(id, { delta: 0, max: nextMax })
        })
        if (typeof $clicksContext?.unregister === 'function') {
            onUnmounted(() => $clicksContext.unregister(id))
        }
    }

    const manualStep = ref<number | null>(null)
    watch(
        () => $clicks?.value,
        () => {
            manualStep.value = null
        },
    )

    const step = computed(() => {
        if (isPrintMode.value) return printAt.value
        if (manualStep.value !== null) return Math.min(manualStep.value, max.value)
        return Math.min(Math.max($clicks?.value ?? 0, 0), max.value)
    })

    const next = () => {
        const total = max.value + 1
        manualStep.value = total > 0 ? (step.value + 1) % total : 0
    }

    const setStep = (target: number) => {
        const clamped = Math.min(Math.max(target, 0), max.value)
        manualStep.value = manualStep.value === clamped ? (clamped + 1) % (max.value + 1) : clamped
    }

    return { step, max, next, setStep, isPrintMode }
}