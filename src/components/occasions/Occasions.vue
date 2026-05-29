<script setup>
import happyBirthday from '@/assets/images/occasions/happy_birthday.png'
import wedding from '@/assets/images/occasions/wedding.png'
import anniversary from '@/assets/images/occasions/anniversary.png'
import childBirthday from '@/assets/images/occasions/child_birthday.png'
import memory from '@/assets/images/occasions/memory.png'
import love from '@/assets/images/occasions/love.png'

const occasions = [
  { name: 'День народження', image: happyBirthday, description: 'Найкращий подарунок на день народження' },
  { name: 'Весілля', image: wedding, description: 'Пісня для першого танцю то особливих моментів' },
  { name: 'Річниця', image: anniversary, description: 'Розкажемо вашу історію музикою' },
  { name: 'День народження дитини', image: childBirthday, description: 'Пісня, що стане спадщиною для вашої дитини' },
  { name: 'Пам\'ять', image: memory, description: 'Вшануємо пам\'ять близької людини' },
  { name: 'Любов', image: love, description: 'Признання в коханні у найкращій формі' },
]
</script>

<template>
    <section class="mx-auto max-w-475 px-6">
        <div class="flex flex-col h-full pt-8">
            <h2 class="text-left text-3xl font-semibold tracking-tight text-white lg:text-4xl">
                Популярні приводи
            </h2>
            <!-- Occasions cards -->
            <div class="mt-6 flex flex-row gap-6">
                <div
                    v-for="occasion in occasions"
                    :key="occasion.name"
                    class="flex flex-col gap-4 rounded-lg border border-[#2a241d] bg-[#1a1f28]/50 transition-transform hover:scale-105"
                >
                    <img
                        :src="occasion.image"
                        :alt="occasion.name"
                        class="rounded-lg "
                    />
                    <div class="relative -mt-6 backdrop-blur-md bg-[#1a1f28]/40 px-4 py-3">
                        <h3 class="text-lg font-medium text-white">
                            {{ occasion.name }}
                        </h3>
                        <p class="text-lg text-gray-400">
                            {{ occasion.description }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>"""