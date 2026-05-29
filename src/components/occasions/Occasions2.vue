<script setup>
import { computed, ref } from 'vue'

import happyBirthday from '@/assets/images/occasions/happy_birthday.png'
import wedding from '@/assets/images/occasions/wedding.png'
import anniversary from '@/assets/images/occasions/anniversary.png'
import childBirthday from '@/assets/images/occasions/child_birthday.png'
import memory from '@/assets/images/occasions/memory.png'
import love from '@/assets/images/occasions/love.png'

const isAllOccasionsShown = ref(false)

const occasions = [
    { name: 'День народження', image: happyBirthday, description: 'Найкращий подарунок на день народження' },
    { name: 'Весілля', image: wedding, description: 'Пісня для першого танцю та особливих моментів' },
    { name: 'Річниця', image: anniversary, description: 'Розкажемо вашу історію музикою' },
    { name: 'День народження дитини', image: childBirthday, description: 'Пісня, що стане спадщиною для вашої дитини' },
    { name: 'Пам\'ять', image: memory, description: 'Вшануємо пам\'ять близької людини' },
    { name: 'Любов', image: love, description: 'Зізнання в коханні у найкращій формі' },
]

const visibleOccasions = computed(() => {
    return isAllOccasionsShown.value
        ? occasions
        : occasions.slice(0, 3)
})
</script>

<template>
    <section class="mx-auto max-w-475 px-4 sm:px-6">
        <div class="flex h-full flex-col pt-8">
            <div class="flex items-center justify-between gap-4">
                <h2 class="text-left text-3xl font-semibold tracking-tight text-white lg:text-4xl">
                    Популярні приводи
                </h2>

                <button @click="isAllOccasionsShown = !isAllOccasionsShown"
                    class="hidden shrink-0 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10 md:inline-flex xl:hidden">
                    {{ isAllOccasionsShown ? 'Приховати' : 'Показати більше' }}
                </button>
            </div>

            <!-- Mobile: all cards with horizontal scroll -->
            <div class="mt-6 flex gap-4 overflow-x-auto pb-4 md:hidden">
                <div v-for="occasion in occasions" :key="occasion.name"
                    class="group flex min-w-65 flex-col overflow-hidden rounded-lg border border-[#2a241d] bg-[#1a1f28]/50 transition-transform hover:scale-[1.02]">
                    <div class="aspect-4/3 w-full overflow-hidden">
                        <img :src="occasion.image" :alt="occasion.name"
                            class="h-full w-full object-cover transition duration-300 group-hover:scale-105">
                    </div>

                    <div class="relative -mt-6 min-h-30 bg-[#1a1f28]/70 px-4 py-3 backdrop-blur-md">
                        <h3 class="text-base font-medium text-white">
                            {{ occasion.name }}
                        </h3>

                        <p class="mt-1 text-sm leading-5 text-gray-400">
                            {{ occasion.description }}
                        </p>
                    </div>
                </div>
            </div>

            <!-- md to xl: 3 cards / all cards with animation -->
            <TransitionGroup tag="div" name="occasion-list"
                class="mt-6 hidden md:grid md:grid-cols-3 md:gap-6 xl:hidden">
                <div v-for="occasion in visibleOccasions" :key="occasion.name"
                    class="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#2a241d] bg-[#1a1f28]/50 transition-transform hover:scale-[1.02]">
                    <div class="aspect-4/3 w-full overflow-hidden">
                        <img :src="occasion.image" :alt="occasion.name"
                            class="h-full w-full object-cover transition duration-300 group-hover:scale-105">
                    </div>

                    <div class="relative -mt-6 min-h-30 bg-[#1a1f28]/70 px-4 py-3 backdrop-blur-md">
                        <h3 class="text-base font-medium text-white sm:text-lg">
                            {{ occasion.name }}
                        </h3>

                        <p class="mt-1 text-sm leading-5 text-gray-400 sm:text-base">
                            {{ occasion.description }}
                        </p>
                    </div>
                </div>
            </TransitionGroup>

            <!-- xl and up: always all cards -->
            <div class="mt-6 hidden gap-6 xl:grid xl:grid-cols-6">
                <div v-for="occasion in occasions" :key="occasion.name"
                    class="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#2a241d] bg-[#1a1f28]/50 transition-transform hover:scale-[1.02]">
                    <div class="aspect-4/3 w-full overflow-hidden">
                        <img :src="occasion.image" :alt="occasion.name"
                            class="h-full w-full object-cover transition duration-300 group-hover:scale-105">
                    </div>

                    <div class="flex min-h-34 flex-1 flex-col border-t border-white/5 bg-[#1a1f28]/80 px-4 py-3">
                        <h3 class="text-base font-medium text-white sm:text-lg">
                            {{ occasion.name }}
                        </h3>

                        <p class="mt-1 text-sm leading-5 text-gray-400 sm:text-base">
                            {{ occasion.description }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.occasion-list-enter-active,
.occasion-list-leave-active {
    transition:
        opacity 260ms ease,
        transform 260ms ease;
}

.occasion-list-enter-from,
.occasion-list-leave-to {
    opacity: 0;
    transform: translateY(14px) scale(0.98);
}

.occasion-list-move {
    transition: transform 260ms ease;
}
</style>