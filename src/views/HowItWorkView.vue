<script setup>
import { ref } from 'vue'
import Navbar from '@/components/layout/Navbar2.vue'
import Footer from '@/components/footer/Footer.vue'
import OrderCard from '@/components/order_card/OrderCard2.vue'

import firstStepIcon from '@/assets/images/how_it_work_view/first_step.png'
import secondStepIcon from '@/assets/images/how_it_work_view/second_step.png'
import thirdStepIcon from '@/assets/images/how_it_work_view/third_step.png'
import fourthStepIcon from '@/assets/images/how_it_work_view/fourth_step.png'
import confidentialityIcon from '@/assets/images/occasions_view/military.png'
import clockIcon from '@/assets/images/how_it_work_view/clock.png'
import calendarIcon from '@/assets/images/how_it_work_view/calendar.png'
import starIcon from '@/assets/images/how_it_work_view/star.png'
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
    icon: clockIcon,
  },
  {
    title: 'Стандартно',
    description: 'Зазвичай ми створюємо пісню за 5–7 днів.',
    icon: calendarIcon,
  },
  {
    title: 'Індивідуально',
    description: 'Для великих та особливих проєктів терміни узгоджуються окремо.',
    icon: starIcon,
  },
]
</script>

<template>
  <section class="relative overflow-hidden bg-[#07080b] text-white">
    <Navbar />

    <div class="pointer-events-none absolute inset-0">
      <div class="absolute left-[-12%] top-24 h-110 w-110 rounded-full bg-violet-600/12 blur-[130px]"></div>
      <div class="absolute right-[-8%] top-28 h-140 w-140 rounded-full bg-fuchsia-500/10 blur-[150px]"></div>
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_48%)]"></div>
    </div>

    <div class="relative mx-auto max-w-350 px-4 mt-10 sm:px-6 lg:mt-14">
      <div class="max-w-4xl">
        <h1 class="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Як це працює?
        </h1>

        <div class="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg md:leading-8">
          <p>
            Ми зробили процес створення пісні простим, зрозумілим і максимально комфортним для вас.
          </p>

          <p class="mt-3 text-violet-400">
            Ваша історія — наша музика. ♥
          </p>
        </div>
      </div>

      <h2 class="mt-12 text-xl font-semibold text-white md:text-2xl">
        4 простих кроки до вашої пісні
      </h2>

      <div class="mt-6 grid gap-4">
        <template
          v-for="(step, index) in steps"
          :key="step.title"
        >
          <article
            class="grid min-h-31 grid-cols-[48px_minmax(0,1fr)] gap-4 rounded-xl border border-white/10 bg-[#10131a]/75 px-4 py-5 sm:grid-cols-[64px_minmax(0,1fr)_72px] sm:items-center sm:gap-5 sm:px-6"
          >
            <div
              class="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 text-base font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.5)] sm:h-13 sm:w-13 sm:text-lg"
            >
              {{ step.number }}
            </div>

            <div class="min-w-0">
              <h3 class="text-lg font-semibold leading-tight text-white md:text-xl">
                {{ step.title }}
              </h3>

              <p class="mt-2 max-w-3xl text-sm leading-6 text-white/65 md:text-base md:leading-7">
                {{ step.description }}
              </p>
            </div>

            <div class="hidden justify-self-end text-violet-400 sm:block">
              <img
                :src="step.sideIcon"
                alt=""
                class="h-14 w-14 object-contain md:h-16 md:w-16"
              >
            </div>
          </article>

          <div
            v-if="index !== steps.length - 1"
            class="flex justify-center text-2xl leading-none text-violet-400"
          >
            ↓
          </div>
        </template>
      </div>

      <div class="mt-8 rounded-xl border border-violet-400/30 bg-violet-500/3 px-5 py-5 sm:px-7">
        <div class="flex items-start gap-4 sm:items-center sm:gap-5">
          <div class="text-4xl leading-none text-violet-400">✦</div>

          <p class="text-sm leading-6 text-white/70 md:text-base md:leading-7">
            Ми завжди на звʼязку на кожному етапі та враховуємо всі ваші побажання.
            Створюємо не просто пісні — створюємо спогади, які залишаються назавжди.
          </p>
        </div>
      </div>

      <div class="mt-8 rounded-xl border border-white/10 bg-[#10131a]/75 px-3 py-3 sm:px-4">
        <h2 class="text-center text-xl font-semibold text-white md:text-2xl">
          Скільки це займає?
        </h2>

        <div class="mt-5 grid gap-4 md:grid-cols-3">
          <article
            v-for="item in timelines"
            :key="item.title"
            class="flex items-center gap-4 rounded-lg border border-white/10 bg-white/2 px-4 py-4"
          >
            <div class="shrink-0 text-violet-400">
              <img
                :src="item.icon"
                alt=""
                class="h-14 w-14 object-contain md:h-16 md:w-16"
              >
            </div>

            <div>
              <h3 class="text-base font-semibold text-white">
                {{ item.title }}
              </h3>

              <p class="mt-1 text-sm leading-6 text-white/60">
                {{ item.description }}
              </p>
            </div>
          </article>
        </div>
      </div>

      <div class="mt-8 rounded-xl border border-violet-400/30 bg-violet-500/3 px-5 py-5 sm:px-7">
        <div class="flex items-start gap-4 sm:gap-5">
          <div class="shrink-0 text-violet-400">
            <img
              :src="confidentialityIcon"
              alt=""
              class="h-14 w-14 object-contain md:h-16 md:w-16"
            >
          </div>

          <div>
            <h2 class="text-lg font-semibold text-white md:text-xl">
              Конфіденційність та безпека
            </h2>

            <p class="mt-2 text-sm leading-6 text-white/65 md:text-base md:leading-7">
              Ми гарантуємо повну конфіденційність вашої історії та всіх даних.
              Ваша довіра — наш пріоритет.
            </p>
          </div>
        </div>
      </div>
    </div>

    <OrderCard />
    <Footer />

  </section>
</template>