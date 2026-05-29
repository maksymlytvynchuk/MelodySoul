<script setup>
import { ref } from 'vue'

import OrderContactModal from '@/components/order_card/OrderContactModal.vue'
import Navbar from '@/components/layout/Navbar2.vue'
import HowItWork from '@/components/how_it_work/HowItWork.vue'
import Footer from '@/components/footer/Footer.vue'

import weddingIcon from '@/assets/images/occasions_view/wedding.png'
import birthdayIcon from '@/assets/images/occasions_view/happy_birthday.png'
import anniversaryIcon from '@/assets/images/occasions_view/anniversary.png'
import childBirthIcon from '@/assets/images/occasions_view/child_birth.png'
import memoryIcon from '@/assets/images/occasions_view/memory.png'
import militaryIcon from '@/assets/images/occasions_view/military.png'
import congratsIcon from '@/assets/images/occasions_view/congrats.png'
import readyMadeSongsIcon from '@/assets/images/occasions_view/ready-made_songs_with_rights.png'

const isOrderContactOpen = ref(false)

const occasions = [
    {
        title: 'Весілля',
        description: 'Пісня для першого танцю, церемонії або особливого подарунка для коханої людини.',
        icon: weddingIcon,
    },
    {
        title: 'День народження',
        description: 'Емоційний та незабутній подарунок, створений саме для іменинника.',
        icon: birthdayIcon,
    },
    {
        title: 'Кохання та річниці',
        description: 'Історія ваших почуттів у музиці — ніжно, романтично та щиро.',
        icon: anniversaryIcon,
    },
    {
        title: 'Народження дитини',
        description: 'Тепла композиція про найцінніший момент у житті вашої сімʼї.',
        icon: childBirthIcon,
    },
    {
        title: 'Памʼять про близьких',
        description: 'Музика, яка допомагає зберегти спогади та важливі емоції.',
        icon: memoryIcon,
    },
    {
        title: 'Для військових та людей на відстані',
        description: 'Пісні підтримки, любові та очікування, які гріють навіть через кілометри.',
        icon: militaryIcon,
    },
    {
        title: 'Привітання та сюрпризи',
        description: 'Оригінальний спосіб сказати важливі слова через музику.',
        icon: congratsIcon,
    },
    {
        title: 'Готові треки з правами',
        description: 'Також у нас можна придбати вже готові треки з повними правами на використання та викуп.',
        icon: readyMadeSongsIcon,
    },
]
</script>

<template>
    <section class="relative overflow-hidden bg-[#07080b] text-white">
        <Navbar />
        <div class="pointer-events-none absolute inset-0">
            <div class="absolute left-[-12%] top-16 h-[420px] w-[420px] rounded-full bg-violet-600/12 blur-[130px]">
            </div>
            <div class="absolute right-[-10%] top-96 h-[520px] w-[520px] rounded-full bg-fuchsia-500/10 blur-[150px]">
            </div>
            <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.10),transparent_45%)]">
            </div>
        </div>

        <div class="relative mx-auto max-w-475 px-4 py-14 sm:px-6 lg:py-20">
            <div class="max-w-5xl">
                <h1 class="text-5xl font-bold tracking-tight text-white md:text-7xl">
                    Для яких подій
                </h1>

                <div class="mt-8 space-y-3 text-lg leading-8 text-white/75 md:text-2xl md:leading-10">
                    <p>
                        Ми створюємо пісні для моментів, які хочеться запамʼятати назавжди
                        <span class="text-violet-400">♥</span>
                    </p>

                    <p>
                        Оберіть привід — і ми перетворимо вашу історію на музику.
                    </p>
                </div>
            </div>

            <div class="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
                <article v-for="occasion in occasions" :key="occasion.title"
                    class="group flex min-h-[190px] gap-6 rounded-xl border border-white/10 bg-[#10131a]/75 px-6 py-6 transition hover:-translate-y-1 hover:border-violet-400/35 hover:bg-[#131722]">
                    <div
                        class="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-violet-500/10 shadow-[0_0_45px_rgba(139,92,246,0.18)]">
                        <img :src="occasion.icon" :alt="occasion.title" class="h-24 w-24 object-contain">
                    </div>

                    <div class="flex min-w-0 flex-col justify-center">
                        <h2 class="text-2xl font-semibold leading-tight text-white">
                            {{ occasion.title }}
                        </h2>

                        <p class="mt-3 max-w-md text-lg leading-8 text-white/65">
                            {{ occasion.description }}
                        </p>
                    </div>
                </article>
            </div>

            <div class="mt-8 rounded-xl border border-violet-400/35 bg-violet-500/[0.03] px-6 py-6 sm:px-8">
                <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div class="flex items-center gap-6">
                        <div
                            class="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-5xl text-violet-400">
                            ✦
                        </div>

                        <div>
                            <h2 class="text-2xl font-semibold text-white md:text-3xl">
                                Не знайшли свій привід?
                            </h2>

                            <p class="mt-3 text-base leading-7 text-white/65 md:text-lg">
                                Ми можемо створити пісню абсолютно для будь-якої історії.
                            </p>
                        </div>
                    </div>

                    <button @click="isOrderContactOpen = true"
                        class="rounded-xl border border-violet-400 px-8 py-4 text-base font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white">
                        Замовити пісню
                    </button>
                </div>
            </div>
        </div>

        <HowItWork />
        <Footer />

        <OrderContactModal v-model:open="isOrderContactOpen" />
    </section>
</template>