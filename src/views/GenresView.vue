<script setup>
import { ref } from 'vue'

import Navbar from '@/components/layout/Navbar2.vue'
import Footer from '@/components/footer/Footer.vue'
import OrderContactModal from '@/components/order_card/OrderContactModal.vue'

// TODO: заміни на свої реальні фото
import popImage from '@/assets/images/genres_view/pop_genre.png'
import rapImage from '@/assets/images/genres_view/hip-hop_rap_genre.png'
import rbImage from '@/assets/images/genres_view/rb_genre.png'
import rockImage from '@/assets/images/genres_view/rock_alternative_genre.png'
import chillImage from '@/assets/images/genres_view/lo-fi_chill_genre.png'
import balladImage from '@/assets/images/genres_view/lyrical_ballads_genre.png'
import danceImage from '@/assets/images/genres_view/dance_club_genre.png'
import acousticImage from '@/assets/images/genres_view/acoustic_genre.png'

const isOrderContactOpen = ref(false)

const waveBars = [
    18, 28, 38, 46, 52, 42, 48, 56, 44, 36,
    34, 48, 64, 72, 58, 46, 54, 62, 50, 38,
    34, 42, 52, 46, 40, 34, 44, 56, 48, 36,
    30, 38, 46, 52, 44, 34,
]

const genres = [
    {
        title: 'Поп',
        description: 'Сучасне звучання, емоційні приспіви та атмосфера, яку хочеться слухати знову і знову.',
        image: popImage,
        icon: 'mic',
    },
    {
        title: 'Hip-Hop / Rap',
        description: 'Стильні біти, сильний вайб та текст із характером і справжніми емоціями.',
        image: rapImage,
        icon: 'flame',
    },
    {
        title: 'R&B',
        description: 'Чуттєві треки про кохання, почуття та особливі моменти.',
        image: rbImage,
        icon: 'heart',
    },
    {
        title: 'Rock / Alternative',
        description: 'Енергія, драйв та живі емоції у кожному рядку.',
        image: rockImage,
        icon: 'guitar',
    },
    {
        title: 'Lo-fi / Chill',
        description: 'Атмосферна музика для теплих спогадів та душевних історій.',
        image: chillImage,
        icon: 'moon',
    },
    {
        title: 'Ліричні балади',
        description: 'Ніжні та глибокі пісні, які торкаються серця.',
        image: balladImage,
        icon: 'piano',
    },
    {
        title: 'Dance / Club',
        description: 'Трендове звучання, динаміка та вайб сучасних хітів.',
        image: danceImage,
        icon: 'globe',
    },
    {
        title: 'Acoustic',
        description: 'Живе та щире звучання з мінімалістичною атмосферою.',
        image: acousticImage,
        icon: 'guitar',
    },
]
</script>

<template>
    <div class="min-h-screen bg-[#07080b] text-white">
        <Navbar />

        <main class="relative overflow-hidden">
            <div class="pointer-events-none absolute inset-0">
                <div class="absolute left-[-12%] top-20 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[130px]">
                </div>
                <div
                    class="absolute right-[-10%] top-64 h-[560px] w-[560px] rounded-full bg-fuchsia-500/10 blur-[150px]">
                </div>
                <div
                    class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_45%)]">
                </div>
            </div>

            <section class="relative mx-auto max-w-475 px-4 py-14 sm:px-6 lg:py-20">
                <div class="max-w-5xl">
                    <h1 class="text-5xl font-bold tracking-tight text-white md:text-7xl">
                        Жанри
                    </h1>

                    <div class="mt-8 space-y-4 text-lg leading-8 text-white/70 md:text-2xl md:leading-10">
                        <p>
                            Ми створюємо пісні у різних стилях — від ніжної лірики до сучасного хіп-хопу.
                        </p>

                        <p>
                            Кожен трек адаптується під вашу історію, настрій та побажання.
                            <span class="text-violet-400">♫</span>
                        </p>
                    </div>
                </div>

                <h2 class="mt-14 text-2xl font-semibold text-white md:text-3xl">
                    Популярні жанри:
                </h2>

                <div class="mt-8 grid gap-5 lg:grid-cols-2 lg:gap-7">
                    <article v-for="genre in genres" :key="genre.title"
                        class="group grid h-[300px] overflow-hidden rounded-xl border border-white/10 bg-[#10131a]/80 transition hover:-translate-y-1 hover:border-violet-400/30 grid-cols-2 lg:h-[280px] xl:h-[260px]">
                        <!-- TEXT SIDE -->
                        <div
                            class="relative z-10 flex h-full min-w-0 flex-col justify-center bg-[#090b10] px-6 py-6 sm:px-8">
                            <div class="mb-6 text-violet-400">
                                <svg v-if="genre.icon === 'mic'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" class="h-10 w-10">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8" />
                                </svg>

                                <svg v-else-if="genre.icon === 'flame'" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    class="h-10 w-10">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M8.5 14.5A4.5 4.5 0 0 0 12 22a7 7 0 0 0 7-7c0-5-4-8-4-12-3 2-5 5-5 9-1.5-1-2.5-2.5-2.5-4.5C5 9.5 5 12 8.5 14.5Z" />
                                </svg>

                                <svg v-else-if="genre.icon === 'heart'" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    class="h-10 w-10">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
                                </svg>

                                <svg v-else-if="genre.icon === 'moon'" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    class="h-10 w-10">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8Z" />
                                </svg>

                                <svg v-else-if="genre.icon === 'piano'" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    class="h-10 w-10">
                                    <rect x="3" y="4" width="18" height="16" rx="2" />
                                    <path d="M8 4v16M12 4v16M16 4v16" />
                                </svg>

                                <svg v-else-if="genre.icon === 'globe'" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                    class="h-10 w-10">
                                    <circle cx="12" cy="12" r="9" />
                                    <path
                                        d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
                                </svg>

                                <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="2" class="h-10 w-10">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 18V5l12-2v13" />
                                    <circle cx="6" cy="18" r="3" />
                                    <circle cx="18" cy="16" r="3" />
                                </svg>
                            </div>

                            <h3 class="text-xl font-semibold text-white md:text-2xl">
                                {{ genre.title }}
                            </h3>

                            <p class="mt-5 line-clamp-4 text-base leading-7 text-white/65 md:text-lg">
                                {{ genre.description }}
                            </p>
                        </div>

                        <!-- IMAGE SIDE -->
                        <div class="relative h-full min-h-0 overflow-hidden">
                            <img :src="genre.image" :alt="genre.title"
                                class="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105">

                            <!-- smooth transition between text and image -->
                            <div
                                class="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-[#090b10] via-[#090b10]/70 to-transparent">
                            </div>

                            <div
                                class="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#090b10]/35">
                            </div>
                        </div>
                    </article>
                </div>

                <div
                    class="mt-8 flex flex-col gap-5 rounded-xl border border-violet-400/15 bg-white/[0.03] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <div class="flex items-start gap-5">
                        <div class="text-4xl text-violet-400">✦</div>

                        <p class="max-w-3xl text-lg leading-8 text-white/75 md:text-2xl">
                            А якщо ви не знаєте, який стиль обрати — ми допоможемо підібрати жанр саме під вашу історію
                            та емоції.
                        </p>
                    </div>

                    <div class="hidden min-w-[260px] justify-end md:flex">
                        <div
                            class="flex h-20 items-center gap-1.5 rounded-lg px-4 drop-shadow-[0_0_18px_rgba(168,85,247,0.65)]">
                            <span v-for="(height, index) in waveBars" :key="index"
                                class="w-1 rounded-full bg-linear-to-b from-violet-400 via-violet-500 to-fuchsia-500"
                                :style="{ height: `${height}px` }"></span>
                        </div>
                    </div>
                </div>

                <div class="mt-12 text-center">
                    <h2 class="text-2xl font-semibold text-white md:text-3xl">
                        Готові створити свій трек?
                    </h2>

                    <p class="mt-3 text-base text-white/60 md:text-lg">
                        Розкажіть нам свою історію, а ми зробимо з неї пісню.
                    </p>

                    <button @click="isOrderContactOpen = true"
                        class="mt-7 rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-10 py-4 text-base font-semibold text-white transition hover:scale-105 hover:from-violet-500 hover:to-violet-400">
                        Замовити пісню
                    </button>
                </div>
            </section>
        </main>

        <Footer />

        <OrderContactModal v-model:open="isOrderContactOpen" />
    </div>
</template>