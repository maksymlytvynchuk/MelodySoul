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
      <div class="absolute left-[-12%] top-24 h-110 w-110 rounded-full bg-violet-600/12 blur-[130px]"></div>
      <div class="absolute right-[-8%] top-28 h-140 w-140 rounded-full bg-fuchsia-500/10 blur-[150px]"></div>
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_48%)]"></div>
    </div>

    <div class="relative mx-auto max-w-350 px-4 mt-10 sm:px-6 lg:mt-14">
      <div class="max-w-5xl">
        <h1 class="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Для яких подій
        </h1>

        <div class="mt-6 space-y-3 text-base leading-7 text-white/75 md:text-lg md:leading-8">
          <p>
            Ми створюємо пісні для моментів, які хочеться запамʼятати назавжди
            <span class="text-violet-400">♥</span>
          </p>

          <p>
            Оберіть привід — і ми перетворимо вашу історію на музику.
          </p>
        </div>
      </div>

      <div class="mt-10 grid gap-4 lg:grid-cols-2 lg:gap-5">
        <article
          v-for="occasion in occasions"
          :key="occasion.title"
          class="group flex items-center min-h-37.5 gap-4 rounded-xl border border-white/10 bg-[#10131a]/75 px-5 py-5 transition hover:-translate-y-1 hover:border-violet-400/35 hover:bg-[#131722] sm:gap-5 sm:px-6"
        >
          <div
            class="flex h-20 w-20 shrink-0 justify-center rounded-full bg-violet-500/10 shadow-[0_0_45px_rgba(139,92,246,0.18)]"
          >
            <img
              :src="occasion.icon"
              :alt="occasion.title"
              class="h-20 w-20 object-contain"
            >
          </div>

          <div class="flex min-w-0 flex-col justify-center">
            <h2 class="text-lg font-semibold leading-tight text-white md:text-xl">
              {{ occasion.title }}
            </h2>

            <p class="mt-2 max-w-md text-sm leading-6 text-white/65 md:text-base md:leading-7">
              {{ occasion.description }}
            </p>
          </div>
        </article>
      </div>

      <div class="mt-8 rounded-xl border border-violet-400/35 bg-violet-500/3 px-5 py-5 sm:px-7">
        <div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div class="flex items-start gap-4 md:items-center md:gap-5">
            <div
              class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-3xl text-violet-400 md:h-16 md:w-16 md:text-4xl"
            >
              ✦
            </div>

            <div>
              <h2 class="text-xl font-semibold text-white md:text-2xl">
                Не знайшли свій привід?
              </h2>

              <p class="mt-2 text-sm leading-6 text-white/65 md:text-base md:leading-7">
                Ми можемо створити пісню абсолютно для будь-якої історії.
              </p>
            </div>
          </div>

          <button
            @click="isOrderContactOpen = true"
            class="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-violet-400 px-6 py-3.5 text-sm font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white md:px-8 md:text-base"
          >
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