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
    <section class="mx-auto max-w-350 px-4 sm:px-6">
        <div class="flex h-full flex-col pt-8">
            <div class="flex items-center justify-between gap-4">
                <h2 class="text-left text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    Популярні приводи
                </h2>

                <button @click="isAllOccasionsShown = !isAllOccasionsShown"
                    class="hidden shrink-0 whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 md:inline-flex xl:hidden">
                    {{ isAllOccasionsShown ? 'Приховати' : 'Показати більше' }}
                </button>
            </div>

            <!-- Mobile -->
            <div class="mt-5 flex gap-4 overflow-x-auto pb-4 md:hidden">
                <div v-for="occasion in occasions" :key="occasion.name"
                    class="group flex min-w-62.5 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#1a1f28]/50 transition-transform hover:scale-[1.02]">
                    <div class="aspect-4/3 w-full overflow-hidden">
                        <img :src="occasion.image" :alt="occasion.name"
                            class="h-full w-full object-cover transition duration-300 group-hover:scale-105">
                    </div>

                    <div class="relative -mt-5 min-h-27 bg-[#1a1f28]/75 px-4 py-3 backdrop-blur-md">
                        <h3 class="text-base font-medium text-white">
                            {{ occasion.name }}
                        </h3>

                        <p class="mt-1 text-sm leading-5 text-gray-400">
                            {{ occasion.description }}
                        </p>
                    </div>
                </div>
            </div>

            <!-- md to xl -->
            <TransitionGroup tag="div" name="occasion-list"
                class="mt-5 hidden md:grid md:grid-cols-3 md:gap-5 xl:hidden">
                <div v-for="occasion in visibleOccasions" :key="occasion.name"
                    class="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#1a1f28]/50 transition-transform hover:scale-[1.02]">
                    <div class="aspect-4/3 w-full overflow-hidden">
                        <img :src="occasion.image" :alt="occasion.name"
                            class="h-full w-full object-cover transition duration-300 group-hover:scale-105">
                    </div>

                    <div class="relative -mt-5 min-h-27 bg-[#1a1f28]/75 px-4 py-3 backdrop-blur-md">
                        <h3 class="text-base font-medium text-white">
                            {{ occasion.name }}
                        </h3>

                        <p class="mt-1 text-sm leading-5 text-gray-400">
                            {{ occasion.description }}
                        </p>
                    </div>
                </div>
            </TransitionGroup>

            <!-- xl and up -->
            <div class="mt-5 hidden gap-4 xl:grid xl:grid-cols-6">
                <div v-for="occasion in occasions" :key="occasion.name"
                    class="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#1a1f28]/50 transition-transform hover:scale-[1.02]">
                    <div class="aspect-4/3 w-full overflow-hidden">
                        <img :src="occasion.image" :alt="occasion.name"
                            class="h-full w-full object-cover transition duration-300 group-hover:scale-105">
                    </div>

                    <div
                        class="relative -mt-5 flex min-h-30 flex-1 flex-col bg-[#1a1f28]/75 px-3 py-3 backdrop-blur-md">
                        <h3 class="text-sm font-medium text-white 2xl:text-base">
                            {{ occasion.name }}
                        </h3>

                        <p class="mt-1 text-sm leading-5 text-gray-400">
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