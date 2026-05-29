<script setup>
import { ref } from 'vue'
import Navbar from '@/components/layout/Navbar2.vue'
import Footer from '@/components/footer/Footer.vue'
import OrderCard from '@/components/order_card/OrderCard2.vue'

import firstStepIcon from '@/assets/images/how_it_work_view/first_step.png'
import secondStepIcon from '@/assets/images/how_it_work_view/second_step.png'
import thirdStepIcon from '@/assets/images/how_it_work_view/third_step.png'
import fourthStepIcon from '@/assets/images/how_it_work_view/fourth_step.png'
// import heroBg from '@/assets/images/hero/HeroBackground.png'
import OrderContactModal from '@/components/order_card/OrderContactModal.vue'

const isOrderContactOpen = ref(false)

const steps = [
  {
    number: '1',
    title: 'Розкажіть свою історію',
    description: 'Напишіть нам у зручний для вас месенджер та розкажіть про свою історію, емоції, побажання й атмосферу майбутньої пісні.',
    sideIcon: firstStepIcon,
  },
  {
    number: '2',
    title: 'Ми створюємо пісню',
    description: 'Наші автори пишуть слова, музику та створюють унікальну аранжировку спеціально для вас.',
    sideIcon: secondStepIcon,
  },
  {
    number: '3',
    title: 'Ви отримуєте та насолоджуєтесь',
    description: 'Отримайте готову пісню та подаруйте незабутні емоції собі та близьким.',
    sideIcon: thirdStepIcon,
  },
  {
    number: '4',
    title: 'Готово!',
    description: 'Ваша пісня готова стати найважливішою частиною вашої історії.',
    sideIcon: fourthStepIcon,
  },
]

const timelines = [
  {
    title: 'Швидко',
    description: 'Пісня може бути готова вже за 1–3 дні.',
    icon: 'clock',
  },
  {
    title: 'Стандартно',
    description: 'Зазвичай ми створюємо пісню за 5–7 днів.',
    icon: 'calendar',
  },
  {
    title: 'Індивідуально',
    description: 'Для великих та особливих проєктів терміни узгоджуються окремо.',
    icon: 'star',
  },
]
</script>

<template>
  <section class="relative overflow-hidden bg-[#07080b] text-white">
    <Navbar />
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute left-[-12%] top-24 h-[440px] w-[440px] rounded-full bg-violet-600/12 blur-[130px]"></div>
      <div class="absolute right-[-8%] top-28 h-[540px] w-[540px] rounded-full bg-fuchsia-500/10 blur-[150px]"></div>
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_48%)]"></div>
    </div>

    <!-- Hero -->
    <div class="relative mx-auto max-w-475 px-4 pt-14 sm:px-6 lg:pt-20">
      <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <h1 class="text-5xl font-bold tracking-tight text-white md:text-7xl">
            Як це працює?
          </h1>

          <div class="mt-8 max-w-3xl text-lg leading-8 text-white/70 md:text-2xl md:leading-10">
            <p>
              Ми зробили процес створення пісні простим, зрозумілим і максимально комфортним для вас.
            </p>

            <p class="mt-3 text-violet-400">
              Ваша історія — наша музика. ♥
            </p>
          </div>
        </div>

        
      </div>

      <h2 class="mt-16 text-2xl font-semibold text-white md:text-3xl">
        4 простих кроки до вашої пісні
      </h2>

      <!-- Steps -->
      <div class="mt-8 grid gap-4">
        <template
          v-for="(step, index) in steps"
          :key="step.title"
        >
          <article
            class="grid min-h-[140px] grid-cols-[54px_minmax(0,1fr)] gap-4 rounded-xl border border-white/10 bg-[#10131a]/75 px-5 py-5 sm:grid-cols-[72px_minmax(0,1fr)_88px] sm:items-center sm:gap-6 sm:px-6"
          >
            <div
              class="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-lg font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.5)] sm:h-14 sm:w-14 sm:text-xl"
            >
              {{ step.number }}
            </div>


            <div class="min-w-0">
              <h3 class="text-xl font-semibold leading-tight text-white md:text-2xl">
                {{ step.title }}
              </h3>

              <p class="mt-3 max-w-3xl text-base leading-7 text-white/65 md:text-lg">
                {{ step.description }}
              </p>
            </div>

            <div class="hidden justify-self-end text-violet-400 sm:block">
                <img :src="step.sideIcon" alt="">
            </div>
          </article>

          <div
            v-if="index !== steps.length - 1"
            class="flex justify-center text-3xl leading-none text-violet-400"
          >
            ↓
          </div>
        </template>
      </div>

      <!-- Note -->
      <div class="mt-8 rounded-xl border border-violet-400/30 bg-violet-500/[0.03] px-6 py-6 sm:px-8">
        <div class="flex items-center gap-6">
          <div class="text-5xl text-violet-400">✦</div>

          <p class="text-base leading-7 text-white/70 md:text-lg">
            Ми завжди на звʼязку на кожному етапі та враховуємо всі ваші побажання.
            Створюємо не просто пісні — створюємо спогади, які залишаються назавжди.
          </p>
        </div>
      </div>

      <!-- Timeline -->
      <div class="mt-8 rounded-xl border border-white/10 bg-[#10131a]/75 px-5 py-6 sm:px-6">
        <h2 class="text-center text-2xl font-semibold text-white md:text-3xl">
          Скільки це займає?
        </h2>

        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <article
            v-for="item in timelines"
            :key="item.title"
            class="flex gap-4 rounded-lg border border-white/10 bg-white/[0.02] px-5 py-4"
          >
            <div class="text-violet-400">
              <svg
                v-if="item.icon === 'clock'"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.8"
                class="h-12 w-12"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l4 2" />
              </svg>

              <svg
                v-else-if="item.icon === 'calendar'"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.8"
                class="h-12 w-12"
              >
                <path d="M5 5h14v15H5zM8 3v4M16 3v4M5 10h14" />
              </svg>

              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.8"
                class="h-12 w-12"
              >
                <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2 7.5 14 3 9.6l6.2-.9L12 3Z" />
              </svg>
            </div>

            <div>
              <h3 class="text-lg font-semibold text-white">
                {{ item.title }}
              </h3>

              <p class="mt-1 text-sm leading-6 text-white/60 md:text-base">
                {{ item.description }}
              </p>
            </div>
          </article>
        </div>
      </div>

      <!-- Security -->
      <div class="mt-8 rounded-xl border border-violet-400/30 bg-violet-500/[0.03] px-6 py-6 sm:px-8">
        <div class="flex gap-6">
          <div class="text-violet-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1.8"
              class="h-14 w-14"
            >
              <path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" />
              <path d="m8.5 12.5 2.2 2.2 4.8-5" />
            </svg>
          </div>

          <div>
            <h2 class="text-xl font-semibold text-white md:text-2xl">
              Конфіденційність та безпека
            </h2>

            <p class="mt-2 text-base leading-7 text-white/65 md:text-lg">
              Ми гарантуємо повну конфіденційність вашої історії та всіх даних.
              Ваша довіра — наш пріоритет.
            </p>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <OrderCard />
      <!-- <div class="mt-8 rounded-xl border border-white/10 bg-[#10131a]/75 px-6 py-9 text-center sm:px-8">
        <h2 class="text-3xl font-semibold text-white md:text-4xl">
          Готові створити свою пісню?
        </h2>

        <p class="mt-3 text-base text-white/60 md:text-lg">
          Розкажіть нам свою історію, а ми перетворимо її на музику.
        </p>

        <button
          @click="isOrderContactOpen = true"
          class="mt-7 rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-10 py-4 text-base font-semibold text-white transition hover:scale-105 hover:from-violet-500 hover:to-violet-400"
        >
          Замовити пісню
        </button>
      </div> -->
    </div>

    <Footer />

    <OrderContactModal v-model:open="isOrderContactOpen" />
  </section>
</template>