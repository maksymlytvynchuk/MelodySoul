<script setup>
import { RouterLink, useRoute } from 'vue-router'

import InstagramIcon from '@/assets/images/footer/Instagram_black.svg'
import TelegramIcon from '@/assets/images/footer/Telegram_black.svg'
import TikTokIcon from '@/assets/images/footer/TikTok_black.svg'
import WhatsappIcon from '@/assets/images/footer/WhatsApp_black.svg'

const route = useRoute()

const currentYear = new Date().getFullYear()

const footerLinks = [
  { name: 'Жанри', to: '/genres', icon: 'music' },
  { name: 'Для яких подій', to: '/occasions', icon: 'calendar' },
  { name: 'Відгуки', to: { path: '/', hash: '#reviews' }, icon: 'star' },
  { name: 'FAQ', to: '/faq', icon: 'help' },
  { name: 'Про нас', to: '/about', icon: 'info' },
]

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/melodysoul?igsh=MWdkaXZmYWplcDU4OQ%3D%3D', icon: InstagramIcon },
  { name: 'Telegram', href: 'https://t.me/melody_sou1', icon: TelegramIcon },
  { name: 'TikTok', href: 'https://www.tiktok.com/@melodysoul52', icon: TikTokIcon },
  { name: 'WhatsApp', href: 'https://wa.me/380938432056', icon: WhatsappIcon },
]

const isActiveLink = (to) => {
  if (typeof to === 'string') {
    return route.path === to
  }

  return route.path === to.path && route.hash === to.hash
}
</script>

<template>
  <footer class="mx-auto mt-6 max-w-350 px-4 pb-6 sm:px-6">
    <div
      class="overflow-hidden rounded-2xl border border-white/5 bg-[#080a0f]/95 shadow-[0_-20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div
        class="grid gap-6 p-5 md:grid-cols-[1fr_1.4fr] md:items-start xl:grid-cols-[1.1fr_1.6fr_1fr] xl:items-center xl:p-6">
        <!-- Brand -->
        <div class="hidden md:block">
          <h2 class="text-xl font-bold text-white">
            MelodySoul
          </h2>

          <p class="mt-2 max-w-sm text-sm leading-6 text-white/50">
            Створюємо персональні пісні для ваших найважливіших історій, подій і людей.
          </p>
        </div>

        <!-- Links -->
        <nav class="grid gap-1 sm:grid-cols-2 md:gap-2 xl:grid-cols-5">
          <RouterLink v-for="link in footerLinks" :key="link.name" :to="link.to"
            class="group flex items-center gap-3 rounded-xl px-2 py-2.5 text-white/65 transition hover:bg-white/4 hover:text-white sm:px-3 xl:flex-col xl:justify-start xl:gap-2 xl:text-center"
            :class="isActiveLink(link.to) ? 'text-violet-300' : ''">
            <span
              class="flex h-7 w-7 shrink-0 items-center justify-center text-white/45 transition group-hover:text-violet-400">
              <svg v-if="link.icon === 'music'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                stroke-width="2" stroke="currentColor" class="h-5 w-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>

              <svg v-else-if="link.icon === 'calendar'" xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="h-5 w-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 2v4m8-4v4M4 9h16M5 5h14v15H5z" />
              </svg>

              <svg v-else-if="link.icon === 'star'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                stroke-width="2" stroke="currentColor" class="h-5 w-5">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2 7.5 14 3 9.6l6.2-.9L12 3Z" />
              </svg>

              <svg v-else-if="link.icon === 'help'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                stroke-width="2" stroke="currentColor" class="h-5 w-5">
                <circle cx="12" cy="12" r="9" />
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M9.75 9a2.25 2.25 0 1 1 3.6 1.8c-.8.55-1.35 1.05-1.35 2.2" />
                <path stroke-linecap="round" d="M12 17h.01" />
              </svg>

              <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                stroke="currentColor" class="h-5 w-5">
                <circle cx="12" cy="12" r="9" />
                <path stroke-linecap="round" d="M12 10v7" />
                <path stroke-linecap="round" d="M12 7h.01" />
              </svg>
            </span>

            <span class="flex min-h-10 items-center justify-center text-sm font-medium leading-5 xl:text-sm">
              {{ link.name }}
            </span>
          </RouterLink>
        </nav>

        <!-- Socials -->
        <div class="border-t border-white/10 pt-5 md:col-span-2 xl:col-span-1 xl:border-t-0 xl:pt-0">
          <div class="flex justify-center gap-3 xl:justify-end">
            <a v-for="social in socialLinks" :key="social.name" :href="social.href" :aria-label="social.name"
              class="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-white/60 transition hover:border-violet-500 hover:bg-violet-500">
              <img :src="social.icon" :alt="social.name" class="h-10 w-10 rounded-full object-contain">
            </a>
          </div>

          <p class="mt-4 text-center text-sm text-white/40 xl:text-right">
            © {{ currentYear }} MelodySoul. Усі права захищені.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>