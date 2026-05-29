<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import InstagramIcon from '@/assets/images/footer/Instagram_black.svg'
import TelegramIcon from '@/assets/images/footer/Telegram_black.svg'
import ViberIcon from '@/assets/images/footer/Viber_black.svg'
import WhatsappIcon from '@/assets/images/footer/WhatsApp_black.svg'

const route = useRoute()


const footerLinks = [
  { name: 'Жанри', to: '/genres', icon: 'music' },
  { name: 'Для яких подій', to: '/occasions', icon: 'calendar' },
  { name: 'Відгуки', to: { path: '/', hash: '#reviews' } },
  { name: 'FAQ', to: '/faq', icon: 'help' },
  { name: 'Про нас', to: '/about', icon: 'info' },
]

const socialLinks = [
  { name: 'Instagram', href: '#', label: 'IG', icon: InstagramIcon },
  { name: 'Telegram', href: '#', label: 'TG', icon: TelegramIcon },
  { name: 'Viber', href: '#', label: 'VB', icon: ViberIcon },
  { name: 'WhatsApp', href: '#', label: 'WA', icon: WhatsappIcon },
]

const isActiveLink = (to) => {
    if (typeof to === 'string') {
        return route.path === to
    }

    return route.path === to.path && route.hash === to.hash
}

</script>

<template>
  <footer class="mx-auto mt-8 max-w-475 px-4 pb-6 sm:px-6">
    <div
      class="overflow-hidden rounded-[28px] border border-white/5 bg-[#080a0f]/95 shadow-[0_-20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl"
    >
      <div class="grid gap-8 p-5 sm:p-6 md:grid-cols-[1fr_1.4fr] md:items-start xl:grid-cols-[1.1fr_1.6fr_1fr] xl:items-center xl:p-8">
        <!-- Brand -->
        <div class="hidden md:block">
          <h2 class="text-2xl font-bold text-white">
            MelodySoul
          </h2>

          <p class="mt-3 max-w-sm text-sm leading-6 text-white/50">
            Створюємо персональні пісні для ваших найважливіших історій, подій і людей.
          </p>
        </div>

        <!-- Links -->
        <nav class="grid gap-1 sm:grid-cols-2 md:gap-2 xl:grid-cols-5">
          <RouterLink
            v-for="link in footerLinks"
            :key="link.name"
            :to="link.to"
            class="group flex items-center gap-3 rounded-xl px-2 py-3 text-white/65 transition hover:bg-white/4 hover:text-white sm:px-3 xl:flex-col xl:justify-center xl:gap-2 xl:text-center"
          >
            <span class="flex h-7 w-7 shrink-0 items-center justify-center text-white/45 transition group-hover:text-violet-400">
              <svg
                v-if="link.icon === 'music'"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="h-5 w-5"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>

              <svg
                v-else-if="link.icon === 'calendar'"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="h-5 w-5"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 2v4m8-4v4M4 9h16M5 5h14v15H5z" />
              </svg>

              <svg
                v-else-if="link.icon === 'star'"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="h-5 w-5"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2 7.5 14 3 9.6l6.2-.9L12 3Z" />
              </svg>

              <svg
                v-else-if="link.icon === 'help'"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="h-5 w-5"
              >
                <circle cx="12" cy="12" r="9" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9a2.25 2.25 0 1 1 3.6 1.8c-.8.55-1.35 1.05-1.35 2.2" />
                <path stroke-linecap="round" d="M12 17h.01" />
              </svg>

              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="h-5 w-5"
              >
                <circle cx="12" cy="12" r="9" />
                <path stroke-linecap="round" d="M12 10v7" />
                <path stroke-linecap="round" d="M12 7h.01" />
              </svg>
            </span>

            <span class="text-base font-medium xl:text-sm">
              {{ link.name }}
            </span>
          </RouterLink>
        </nav>

        <!-- Socials -->
        <div class="border-t border-white/10 pt-5 md:col-span-2 xl:col-span-1 xl:border-t-0 xl:pt-0">
          <div class="flex justify-center gap-4 xl:justify-end">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              :aria-label="social.name"
              class="flex h-11 w-11 items-center justify-center rounded-full border bg-white/60 hover:border-violet-500 hover:bg-violet-500"
            >
              <img :src="social.icon" :alt="social.name" class="h-11 w-11 rounded-full  bg-size-[80%] object-contain" />
            </a>
          </div>

          <p class="mt-5 text-center text-sm text-white/40 xl:text-right">
            © 2026 MelodySoul. Усі права захищені.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>