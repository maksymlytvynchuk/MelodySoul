<script setup>
import { ref } from 'vue'
import logo from '/MelodySoul.ico'
import OrderContactModal from '@/components/order_card/OrderContactModal.vue'

const isMenuOpen = ref(false)
const isOrderContactOpen = ref(false)


// const menuItems = [
//   { name: 'Як це працює', href: '#how-it-works' },
//   { name: 'Жанри', href: '#genres' },
//   { name: 'Для яких подій', href: '#events' },
//   { name: 'Відгуки', href: '#testimonials' },
//   { name: 'FAQ', href: '#faq' },
//   { name: 'Про нас', href: '#about' },
// ]

const navLinks = [
  { name: 'Як це працює', to: { path: '/', hash: '#how-it-works' } },
  { name: 'Жанри', to: '/genres' },
  { name: 'Для яких подій', to: '/occasions' },
  { name: 'Відгуки', to: { path: '/', hash: '#reviews' } },
  { name: 'FAQ', to: { path: '/', hash: '#faq' } },
  { name: 'Про нас', to: '/about' },
]
// const scrollToSection = (href) => {
//   isMenuOpen.value = false

//   const section = document.querySelector(href)

//   if (section) {
//     section.scrollIntoView({
//       behavior: 'smooth',
//       block: 'start',
//     })
//   }
// }
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/5 bg-[#07080b]/80 backdrop-blur-xl">
    <div class="mx-auto max-w-475 px-6">
      <div class="flex h-20 items-center justify-between">
        <!-- Logo -->
        <a href="#" class="flex items-center gap-3">
          <img :src="logo" alt="MelodySoul Logo" class="h-9 w-11 lg:h-11 lg:w-13" />
          <!-- <div class="flex h-8 w-8 items-center justify-center">
            <span class="h-5 w-1 rounded-full bg-violet-500"></span>
            <span class="mx-0.75 h-8 w-1 rounded-full bg-violet-400"></span>
            <span class="h-4 w-1 rounded-full bg-pink-400"></span>
          </div> -->
          <span class="text-2xl font-semibold tracking-tight text-white lg:text-3xl">
            MelodySoul
          </span>
        </a>

        <!-- Desktop nav -->
        <nav class="hidden items-center lg:gap-6 xl:gap-10 lg:flex">
          <a v-for="item in menuItems" :key="item.name" :href="item.href"
            class="lg:text-sm xl:text-lg font-medium text-white/80 transition-colors hover:text-violet-300"
            @click.prevent="scrollToSection(item.href)">
            {{ item.name }}
          </a>
        </nav>

        <!-- Desktop actions -->
        <div class="hidden items-center gap-4 lg:flex">
          <!-- <a
            href="#"
            class="lg:text-sm xl:text-lg font-medium text-white/80 transition-colors hover:text-white"
          >
            Увійти
          </a> -->
          <button @click="isOrderContactOpen = true"
            class="rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-6 py-3 font-medium lg:text-sm xl:text-lg text-white transition hover:scale-105">
            Замовити пісню
          </button>
        </div>

        <!-- Mobile burger -->
        <button type="button"
          class="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
          @click="isMenuOpen = !isMenuOpen" aria-label="Відкрити меню">
          <span class="sr-only">Menu</span>
          <div class="relative h-5 w-5">
            <span class="absolute left-0 top-0 h-0.5 w-5 rounded bg-white transition-all duration-300"
              :class="isMenuOpen ? 'translate-y-2 rotate-45' : ''"></span>
            <span class="absolute left-0 top-2 h-0.5 w-5 rounded bg-white transition-all duration-300"
              :class="isMenuOpen ? 'opacity-0' : ''"></span>
            <span class="absolute left-0 top-4 h-0.5 w-5 rounded bg-white transition-all duration-300"
              :class="isMenuOpen ? '-translate-y-2 -rotate-45' : ''"></span>
          </div>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->

  </header>
  <div class="fixed inset-0 z-40 lg:hidden" :class="isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'">
    <!-- ФОН -->
    <!-- <div
      class="absolute inset-0 transition-opacity duration-300"
      :class="isMenuOpen ? 'opacity-100' : 'opacity-0'"
    ></div> -->

    <!-- КОНТЕНТ -->
    <div
      class="fixed inset-0 px-6 pt-24 flex flex-col items-center gap-8 bg-[#07080b] transition-opacity duration-300 ease-in-out"
      :class="isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-0'">
      <nav class="relative flex w-full flex-col items-center gap-5">
        <a v-for="item in menuItems" :key="item.name" :href="item.href"
          class="text-lg font-medium text-white/85 hover:text-violet-300" @click.prevent="scrollToSection(item.href)">
          {{ item.name }}
        </a>
      </nav>
      <div class="flex w-full flex-col gap-3 pt-2">
        <!-- <a href="#"
          class="rounded-xl text-lg border border-white/10 bg-white/5 px-5 py-3 text-center font-semibold text-white hover:bg-white/10">
          Увійти
        </a> -->

        <button
          class="rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-5 py-3 text-center text-lg font-semibold text-white"
          @click="isOrderContactOpen = true">
          Замовити пісню
        </button>
      </div>
    </div>
    <OrderContactModal v-model:open="isOrderContactOpen" />
  </div>
</template>