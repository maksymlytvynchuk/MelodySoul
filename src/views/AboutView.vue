<script setup>
import Navbar from '@/components/layout/Navbar2.vue'
import Footer from '@/components/footer/Footer.vue'
</script>

<template>
    <main class="min-h-screen bg-[#07080b] text-white">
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
        <Navbar />
        <section class="mx-auto max-w-475 px-4 py-14 sm:px-6 lg:py-20">
            <div class="max-w-4xl">
                <h1 class="text-5xl font-bold tracking-tight text-white md:text-7xl">
                    Про нас
                </h1>

                <div class="mt-10 space-y-7 text-xl leading-9 text-white/75 md:text-2xl md:leading-10">
                    <p>
                        <span class="font-medium text-violet-400">MelodySoul</span>
                        — це команда людей, які вірять, що музика може зберігати найцінніші емоції.
                    </p>

                    <p>
                        Ми створюємо не просто пісні — ми перетворюємо ваші історії,
                        почуття та спогади на музику, яку хочеться слухати знову і знову.
                    </p>
                </div>

                <div class="mt-12">
                    <h2 class="flex items-center gap-4 text-2xl font-bold text-white md:text-3xl">
                        <span class="text-violet-400">♥</span>
                        Індивідуальні треки для:
                    </h2>

                    <ul class="mt-8 space-y-4 text-xl text-white/75 md:text-2xl">
                        <li class="before:mr-4 before:text-violet-400 before:content-['•']">кохання та річниць</li>
                        <li class="before:mr-4 before:text-violet-400 before:content-['•']">днів народження</li>
                        <li class="before:mr-4 before:text-violet-400 before:content-['•']">весіль</li>
                        <li class="before:mr-4 before:text-violet-400 before:content-['•']">привітань</li>
                        <li class="before:mr-4 before:text-violet-400 before:content-['•']">памʼяті про близьких</li>
                        <li class="before:mr-4 before:text-violet-400 before:content-['•']">військових та людей на
                            відстані</li>
                        <li class="before:mr-4 before:text-violet-400 before:content-['•']">будь-яких особливих моментів
                        </li>
                    </ul>
                </div>

                <p class="mt-10 max-w-5xl text-xl leading-9 text-white/75 md:text-2xl md:leading-10">
                    Наша команда працює з професійними авторами, вокалістами та саунд-продюсерами,
                    щоб кожна пісня звучала по-справжньому якісно та емоційно.
                </p>

                <div class="mt-12">
                    <h2 class="flex items-center gap-4 text-2xl font-bold text-white md:text-3xl">
                        <span class="text-violet-400">✦</span>
                        Ми цінуємо:
                    </h2>

                    <ul class="mt-7 space-y-3 text-xl text-white/75 md:text-2xl">
                        <li>✦ конфіденційність</li>
                        <li>✦ живі емоції</li>
                        <li>✦ сучасне звучання</li>
                        <li>✦ увагу до деталей</li>
                        <li>✦ ваші історії</li>
                    </ul>
                </div>

                <p class="mt-10 max-w-4xl text-xl leading-9 text-white/75 md:text-2xl md:leading-10">
                    Кожен трек створюється з нуля саме під вас — без шаблонів та випадкових текстів.
                </p>

                <p class="mt-8 text-xl leading-9 text-white/80 md:text-2xl">
                    MelodySoul — коли музика стає частиною вашої історії. 🎵
                </p>
            </div>
        </section>
        <Footer />
    </main>
</template>