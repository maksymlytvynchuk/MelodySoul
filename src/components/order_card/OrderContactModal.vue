<script setup>
import { onBeforeUnmount, watch } from 'vue'

import InstagramIcon from '@/assets/images/footer/Instagram_black.svg'
import TelegramIcon from '@/assets/images/footer/Telegram_black.svg'
import TikTikIcon from '@/assets/images/footer/TikTok_black.svg'
import WhatsappIcon from '@/assets/images/footer/WhatsApp_black.svg'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:open'])

const contactLinks = [
  {
    name: 'Telegram',
    description: 'Написати в Telegram',
    href: 'https://t.me/melody_sou1',
    icon: TelegramIcon,
    bg: 'bg-[#2AABEE]',
  },
  {
    name: 'TikTok',
    description: 'Написати в TikTok',
    href: 'https://tiktok.com/@melodysoul52',
    icon: TikTikIcon,
    bg: 'bg-[#000000]',
  },
  {
    name: 'WhatsApp',
    description: 'Написати у WhatsApp',
    href: 'https://wa.me/380938432056',
    icon: WhatsappIcon,
    bg: 'bg-[#25D366]',
  },
  {
    name: 'Instagram',
    description: 'Написати в Instagram',
    href: 'https://instagram.com/melodysoul',
    icon: InstagramIcon,
    bg: 'bg-linear-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5]',
  },
]

const closeModal = () => {
  emit('update:open', false)
}

watch(
  () => props.open,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  }
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-9999 flex items-center justify-center px-4 py-6"
      >
        <div
          class="absolute inset-0 bg-black/75 backdrop-blur-sm"
          @click="closeModal"
        ></div>

        <Transition
          appear
          enter-active-class="transition duration-250 ease-out"
          enter-from-class="translate-y-5 scale-95 opacity-0"
          enter-to-class="translate-y-0 scale-100 opacity-100"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="translate-y-0 scale-100 opacity-100"
          leave-to-class="translate-y-5 scale-95 opacity-0"
        >
          <div
            class="relative z-10 w-full max-w-160 rounded-2xl border border-white/10 bg-[#17191f]/95 p-5 shadow-[0_20px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-7"
          >
            <button
              type="button"
              @click="closeModal"
              class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-white/45 transition hover:bg-white/5 hover:text-white"
              aria-label="Закрити"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                class="h-6 w-6"
              >
                <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            <div class="pr-10 text-center">
              <h2 class="text-2xl font-bold text-white sm:text-3xl">
                Звʼяжіться з нами
              </h2>

              <p class="mt-3 text-sm leading-6 text-white/60 sm:text-base">
                Оберіть зручний для вас спосіб, щоб замовити пісню
              </p>
            </div>

            <div class="mt-6 grid gap-3">
              <a
                v-for="link in contactLinks"
                :key="link.name"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/4 px-4 py-4 transition hover:border-violet-400/30 hover:bg-white/[0.07]"
              >
                <span
                  class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                  :class="link.bg"
                >
                  <img
                    :src="link.icon"
                    :alt="link.name"
                    class="h-7 w-7 object-contain invert"
                  >
                </span>

                <span class="min-w-0 flex-1">
                  <span class="block text-base font-semibold text-white">
                    {{ link.name }}
                  </span>

                  <span class="mt-1 block text-sm text-white/55">
                    {{ link.description }}
                  </span>
                </span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  class="h-5 w-5 shrink-0 text-white/45 transition group-hover:translate-x-1 group-hover:text-white"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>