<script setup>
import { ref } from 'vue'
import OrderContactModal from '@/components/order_card/OrderContactModal.vue'

const isOrderContactOpen = ref(false)

const steps = [
    {
        number: '1',
        title: 'Розкажіть свою історію',
        description: 'Напишіть нам у зручний для вас месенджер та розкажіть про свою історію, емоції, побажання й атмосферу майбутньої пісні.',
        icon: 'edit',
    },
    {
        number: '2',
        title: 'Ми створюємо пісню',
        description: 'Наші артисти пишуть слова, музику та створюють унікальну аранжировку',
        icon: 'music',
    },
    {
        number: '3',
        title: 'Ви отримуєте та насолоджуєтесь',
        description: 'Отримайте готову пісню та подаруйте незабутні емоції собі та близьким',
        icon: 'gift',
    },
    {
        number: '✓',
        title: 'Готово!',
        description: 'Ваша пісня готова стати найважливішою частиною вашої історії',
        icon: 'check',
    },
]
</script>

<template>
    <section id="how-it-works" class="mx-auto mt-6 mb-6 max-w-475 px-4 sm:px-6">
        <div class="flex flex-col">
            <h2 class="mb-8 text-left text-3xl font-bold text-white lg:text-center lg:text-4xl">
                Як це працює?
            </h2>

            <!-- Mobile / Tablet -->
            <div class="relative lg:hidden">
                <div class="absolute left-7 top-7 bottom-7 w-px border-l border-dashed border-white/25"></div>

                <div class="grid gap-4">
                    <div v-for="step in steps" :key="step.title"
                        class="relative grid min-w-0 grid-cols-[56px_minmax(0,1fr)] gap-4">
                        <div
                            class="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-violet-400/40 bg-violet-600 text-lg font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.45)]">
                            {{ step.number }}
                        </div>

                        <div
                            class="flex min-w-0 items-center justify-between gap-4 rounded-xl border border-white/5 bg-[#111317]/90 px-4 py-4 shadow-[0_10px_35px_rgba(0,0,0,0.25)]">
                            <div class="min-w-0">
                                <h3 class="text-lg font-semibold leading-snug text-white">
                                    {{ step.title }}
                                </h3>

                                <p class="mt-2 text-sm leading-relaxed text-white/60">
                                    {{ step.description }}
                                </p>
                            </div>

                            <div
                                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/4 text-violet-400">
                                <svg v-if="step.icon === 'edit'" xmlns="http://www.w3.org/2000/svg" fill="none"
                                    viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="h-7 w-7">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M16.862 4.487 19.5 7.125m-2.638-2.638L7.5 13.85 6 18l4.15-1.5 9.362-9.362a1.864 1.864 0 0 0-2.65-2.65Z" />
                                </svg>

                                <svg v-else-if="step.icon === 'music'" xmlns="http://www.w3.org/2000/svg" fill="none"
                                    viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="h-7 w-7">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 18V5l12-2v13" />
                                    <circle cx="6" cy="18" r="3" />
                                    <circle cx="18" cy="16" r="3" />
                                </svg>

                                <svg v-else-if="step.icon === 'gift'" xmlns="http://www.w3.org/2000/svg" fill="none"
                                    viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="h-7 w-7">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M20 12v8H4v-8m16 0H4m16 0v-2H4v2m8-2v10m0-10H8.5A2.5 2.5 0 1 1 12 6.5m0 3.5h3.5A2.5 2.5 0 1 0 12 6.5" />
                                </svg>

                                <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="2.4" stroke="currentColor" class="h-7 w-7">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <button
                @click="isOrderContactOpen = true"
                class="w-full mt-4 rounded-2xl bg-linear-to-r from-violet-600 to-violet-500 px-6 py-4 text-base font-medium transition hover:scale-105 lg:hidden">
                Замовити пісню
            </button>
            <!-- Desktop -->
            <div class="hidden lg:flex lg:w-full lg:items-start lg:justify-center">
                <div class="flex w-full items-start justify-between">
                    <template v-for="(step, index) in steps" :key="step.title">
                        <div class="flex min-w-0 items-start gap-4">
                            <div
                                class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-violet-400/40 bg-violet-600 text-xl font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.45)]">
                                {{ step.number }}
                            </div>

                            <div class="min-w-0 max-w-65">
                                <h3 class="text-lg font-semibold leading-snug text-white">
                                    {{ step.title }}
                                </h3>

                                <p class="mt-2 text-base leading-relaxed text-white/60">
                                    {{ step.description }}
                                </p>
                            </div>
                        </div>

                        <div v-if="index !== steps.length - 1" class="flex shrink-0 items-center pt-5 text-white/45">
                            <span
                                class="h-0.5 w-14 rounded-full bg-[repeating-linear-gradient(to_right,rgba(255,255,255,0.4)_0,rgba(255,255,255,0.4)_10px,transparent_10px,transparent_14px)]"></span>

                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"
                                class="-ml-1 h-5 w-5">
                                <path d="M5 12h14" />
                                <path d="m13 6 6 6-6 6" />
                            </svg>
                        </div>
                    </template>
                </div>
            </div>
        </div>
        <OrderContactModal v-model:open="isOrderContactOpen" />
    </section>
</template>