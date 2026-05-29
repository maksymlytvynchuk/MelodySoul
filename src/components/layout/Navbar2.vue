<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import logo from '/MelodySoul.ico'
import OrderContactModal from '@/components/order_card/OrderContactModal.vue'

const route = useRoute()

const isMenuOpen = ref(false)
const isOrderContactOpen = ref(false)

const navLinks = [
    { name: 'Як це працює', to: '/how-it-works' },
    { name: 'Жанри', to: '/genres' },
    { name: 'Для яких подій', to: '/occasions' },
    { name: 'Відгуки', to: { path: '/', hash: '#reviews' } },
    { name: 'FAQ', to: '/faq' },
    { name: 'Про нас', to: '/about' },
]

const closeMenu = () => {
    isMenuOpen.value = false
}

const isActiveLink = (to) => {
    if (typeof to === 'string') {
        return route.path === to
    }

    return route.path === to.path && route.hash === to.hash
}
</script>

<template>
  <header
    class="top-0 z-50 w-full border-b border-white/5 bg-[#07080b]/80 backdrop-blur-xl"
    :class="isMenuOpen ? 'fixed' : 'sticky'"
  >
    <div class="mx-auto max-w-350 px-4 sm:px-6">
      <div class="flex h-16 items-center justify-between sm:h-20">
        <!-- Logo -->
        <RouterLink to="/" class="flex min-w-0 items-center gap-2 sm:gap-3" @click="closeMenu">
          <img
            :src="logo"
            alt="MelodySoul Logo"
            class="h-8 w-10 shrink-0 lg:h-10 lg:w-12"
          >

          <span class="truncate text-xl font-semibold tracking-tight text-white sm:text-2xl lg:text-3xl">
            MelodySoul
          </span>
        </RouterLink>

        <!-- Desktop nav -->
        <nav class="hidden items-center lg:flex lg:gap-5 xl:gap-8">
          <RouterLink
            v-for="link in navLinks"
            :key="link.name"
            :to="link.to"
            class="relative whitespace-nowrap py-6 font-medium transition-colors lg:text-sm xl:text-base"
            :class="isActiveLink(link.to) ? 'text-white' : 'text-white/80 hover:text-violet-300'"
          >
            {{ link.name }}

            <span
              class="absolute bottom-0 left-0 h-0.5 w-full bg-violet-500 transition-transform"
              :class="isActiveLink(link.to) ? 'scale-x-100' : 'scale-x-0'"
            ></span>
          </RouterLink>
        </nav>

        <!-- Desktop actions -->
        <div class="hidden items-center gap-4 lg:flex">
          <button
            @click="isOrderContactOpen = true"
            class="inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-5 py-3 text-sm font-medium text-white transition hover:scale-105 xl:text-base"
          >
            Замовити пісню
          </button>
        </div>

        <!-- Mobile burger -->
        <button
          type="button"
          class="relative z-50 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 sm:h-11 sm:w-11 lg:hidden"
          @click="isMenuOpen = !isMenuOpen"
          aria-label="Відкрити меню"
        >
          <div class="relative h-5 w-5">
            <span
              class="absolute left-0 top-0 h-0.5 w-5 rounded bg-white transition-all duration-300"
              :class="isMenuOpen ? 'translate-y-2 rotate-45' : ''"
            ></span>
            <span
              class="absolute left-0 top-2 h-0.5 w-5 rounded bg-white transition-all duration-300"
              :class="isMenuOpen ? 'opacity-0' : ''"
            ></span>
            <span
              class="absolute left-0 top-4 h-0.5 w-5 rounded bg-white transition-all duration-300"
              :class="isMenuOpen ? '-translate-y-2 -rotate-45' : ''"
            ></span>
          </div>
        </button>
      </div>
    </div>
  </header>

  <div v-if="isMenuOpen" class="h-16 sm:h-20 lg:hidden"></div>

  <!-- Mobile menu -->
  <div
    class="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-[#07080b] px-5 pb-6 pt-5 transition-opacity duration-300 sm:top-20 sm:px-6 sm:pb-8 sm:pt-6 lg:hidden"
    :class="isMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'"
  >
    <nav class="flex w-full flex-col items-center gap-3 sm:gap-5">
      <RouterLink
        v-for="link in navLinks"
        :key="link.name"
        :to="link.to"
        class="text-base font-medium transition sm:text-lg"
        :class="isActiveLink(link.to) ? 'text-violet-300' : 'text-white/85 hover:text-violet-300'"
        @click="closeMenu"
      >
        {{ link.name }}
      </RouterLink>
    </nav>

    <div class="mt-6 flex w-full flex-col gap-3 sm:mt-8">
      <button
        class="inline-flex w-full items-center justify-center whitespace-nowrap rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-5 py-3 text-center text-base font-semibold text-white sm:text-lg"
        @click="isOrderContactOpen = true; closeMenu()"
      >
        Замовити пісню
      </button>
    </div>
  </div>

  <OrderContactModal v-model:open="isOrderContactOpen" />
</template>