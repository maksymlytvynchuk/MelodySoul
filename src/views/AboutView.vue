<script setup>
import Navbar from '@/components/layout/Navbar2.vue'
import Footer from '@/components/footer/Footer.vue'
</script>

<template>
    <section class="relative overflow-hidden bg-[#07080b] text-white">
        <Navbar />

        <div class="pointer-events-none absolute inset-0">
            <div class="absolute left-[-12%] top-24 h-110 w-110 rounded-full bg-violet-600/12 blur-[130px]"></div>
            <div class="absolute right-[-8%] top-28 h-140 w-140 rounded-full bg-fuchsia-500/10 blur-[150px]"></div>
            <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_48%)]">
            </div>
        </div>

        <div class="relative mx-auto max-w-350 px-4 py-12 sm:px-6 lg:py-16">
            <div class="max-w-5xl">
                <h1 class="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Про нас
                </h1>

                <div class="mt-8 space-y-5 text-base leading-7 text-white/75 md:text-lg md:leading-8">
                    <p>
                        <span class="font-medium text-violet-400">MelodySoul</span>
                        — це команда людей, які вірять, що музика може зберігати найцінніші емоції.
                    </p>

                    <p>
                        Ми створюємо не просто пісні — ми перетворюємо ваші історії,
                        почуття та спогади на музику, яку хочеться слухати знову і знову.
                    </p>
                </div>

                <div class="mt-10">
                    <h2 class="flex items-center gap-3 text-xl font-bold text-white md:text-2xl">
                        <span class="text-violet-400">♥</span>
                        Індивідуальні треки для:
                    </h2>

                    <ul class="mt-6 grid gap-3 text-base text-white/75 md:text-lg">
                        <li class="before:mr-3 before:text-violet-400 before:content-['•']">кохання та річниць</li>
                        <li class="before:mr-3 before:text-violet-400 before:content-['•']">днів народження</li>
                        <li class="before:mr-3 before:text-violet-400 before:content-['•']">весіль</li>
                        <li class="before:mr-3 before:text-violet-400 before:content-['•']">привітань</li>
                        <li class="before:mr-3 before:text-violet-400 before:content-['•']">памʼяті про близьких</li>
                        <li class="before:mr-3 before:text-violet-400 before:content-['•']">військових та людей на
                            відстані</li>
                        <li class="before:mr-3 before:text-violet-400 before:content-['•']">будь-яких особливих моментів
                        </li>
                    </ul>
                </div>

                <p class="mt-10 text-base leading-7 text-white/75 md:text-lg md:leading-8">
                    Наша команда працює з професійними авторами, вокалістами та саунд-продюсерами,
                    щоб кожна пісня звучала по-справжньому якісно та емоційно.
                </p>

                <div class="mt-10">
                    <h2 class="flex items-center gap-3 text-xl font-bold text-white md:text-2xl">
                        <span class="text-violet-400">✦</span>
                        Ми цінуємо:
                    </h2>

                    <ul class="mt-6 grid gap-3 text-base text-white/75 md:text-lg">
                        <li>✦ конфіденційність</li>
                        <li>✦ живі емоції</li>
                        <li>✦ сучасне звучання</li>
                        <li>✦ увагу до деталей</li>
                        <li>✦ ваші історії</li>
                    </ul>
                </div>

                <p class="mt-10 text-base leading-7 text-white/75 md:text-lg md:leading-8">
                    Кожен трек створюється з нуля саме під вас — без шаблонів та випадкових текстів.
                </p>

                <p class="mt-6 text-lg font-medium leading-8 text-white/85 md:text-xl">
                    MelodySoul — коли музика стає частиною вашої історії. 🎵
                </p>
            </div>
        </div>

        <Footer />
    </section>
</template>