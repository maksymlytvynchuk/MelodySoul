<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import WaveSurfer from 'wavesurfer.js'
import OrderContactModal from '@/components/order_card/OrderContactModal.vue'

import heroBgDesktop from '@/assets/images/hero/HeroBackground.png'
import heroBgMobile from '@/assets/images/hero/HeroMobileBackground.png'

import musicIcon from '@/assets/images/hero/music.png'
import artistIcon from '@/assets/images/hero/artists.png'
import confidentialityIcon from '@/assets/images/hero/confidentiality.png'
import qualityIcon from '@/assets/images/hero/term_and_quality.png'

import star from '@/assets/images/hero/star.png'

import song1 from '@/assets/audio/happy_birthday.mp3'
import song2 from '@/assets/audio/for_military.mp3'
import song3 from '@/assets/audio/wedding_story.mp3'
import song4 from '@/assets/audio/for_friend.mp3'
import song1Peaks from '@/assets/audio-peaks/happy_birthday_peaks.json'
import song2Peaks from '@/assets/audio-peaks/for_military_peaks.json'
import song3Peaks from '@/assets/audio-peaks/wedding_story_peaks.json'
import song4Peaks from '@/assets/audio-peaks/for_friend_peaks.json'

const route = useRoute()

const features = [
  { name: '100% оригінальна музика', icon_path: musicIcon },
  { name: 'Професійні артисти', icon_path: artistIcon },
  { name: 'Конфіденційно та безпечно', icon_path: confidentialityIcon },
  { name: 'Швидко та якісно', icon_path: qualityIcon },
]

const rawTracks = [
  {
    title: 'Привітання з Днем Народження',
    src: song1,
    // duration: '03:16',
    peaks: song1Peaks.data,
  },
  {
    title: 'Для військового',
    src: song2,
    // duration: '02:33',
    peaks: song2Peaks.data,
  },
  {
    title: 'Весільна історія',
    src: song3,
    // duration: '03:52',
    peaks: song3Peaks.data,
  },
  {
    title: 'Для друга',
    src: song4,
    // duration: '03:52',
    peaks: song4Peaks.data,
  },
]
const tracks = ref([])

const mainWaveform = ref(null)
const modalWaveform = ref(null)

const mainWaveSurfer = ref(null)
const modalWaveSurfer = ref(null)

const mainIsPlaying = ref(false)
const modalIsPlaying = ref(false)

const isOrderContactOpen = ref(false)
const isPlaylistOpen = ref(false)

const mainTrack = ref(null)
const modalTrack = ref(null)

const duration = ref('0:00')

const createWaveSurfer = (container) => {
  return WaveSurfer.create({
    container,

    waveColor: '#6d6a6e',
    progressColor: '#8b5cf6',
    cursorColor: 'transparent',

    barWidth: 2,
    barGap: 2,
    height: 70,

    fillParent: true,
    autoscroll: false,
    normalize: true,
    interact: true,
  })
}

const loadTrackDuration = (track) => {
  return new Promise((resolve) => {
    const audio = new Audio(track.src)

    audio.preload = 'metadata'

    audio.addEventListener('loadedmetadata', () => {
      resolve({
        ...track,
        duration: formatTime(audio.duration),
      })
    })

    audio.addEventListener('error', () => {
      resolve({
        ...track,
        duration: '0:00',
      })
    })
  })
}

onMounted(async () => {
  tracks.value = await Promise.all(
    rawTracks.map(loadTrackDuration)
  )

  mainTrack.value = tracks.value[0]
  modalTrack.value = tracks.value[0]

  mainWaveSurfer.value = createWaveSurfer(
    mainWaveform.value
  )

  mainWaveSurfer.value.load(
    mainTrack.value.src,
    mainTrack.value.peaks
  )

  mainWaveSurfer.value.on('ready', () => {
    duration.value = formatTime(
      mainWaveSurfer.value.getDuration()
    )
  })

  mainWaveSurfer.value.on('finish', () => {
    mainIsPlaying.value = false
  })
})

watch(isPlaylistOpen, async (open) => {
  if (open) {
    if (mainWaveSurfer.value?.isPlaying()) {
      mainWaveSurfer.value.pause()
      mainIsPlaying.value = false
    }

    await nextTick()

    modalWaveSurfer.value = createWaveSurfer(
      modalWaveform.value
    )

    modalWaveSurfer.value.load(
      modalTrack.value.src,
      modalTrack.value.peaks
    )

    modalWaveSurfer.value.on('finish', () => {
      modalIsPlaying.value = false
    })

    return
  }

  if (modalWaveSurfer.value) {
    modalWaveSurfer.value.destroy()
    modalWaveSurfer.value = null
  }

  modalIsPlaying.value = false
})

const toggleMainPlay = () => {
  if (!mainWaveSurfer.value) return

  mainWaveSurfer.value.playPause()

  mainIsPlaying.value = !mainIsPlaying.value
}

const toggleModalPlay = () => {
  if (!modalWaveSurfer.value) return

  modalWaveSurfer.value.playPause()

  modalIsPlaying.value = !modalIsPlaying.value
}

const changeModalTrack = async (track) => {
  modalTrack.value = track

  if (!modalWaveSurfer.value) return

  modalIsPlaying.value = false

  await modalWaveSurfer.value.load(
    track.src,
    track.peaks
  )

  await modalWaveSurfer.value.play()

  modalIsPlaying.value = true
}

function formatTime(sec) {
  if (!Number.isFinite(sec)) return '0:00'

  const minutes = Math.floor(sec / 60)

  const seconds = Math.floor(sec % 60)
    .toString()
    .padStart(2, '0')

  return `${minutes}:${seconds}`
}
</script>

<template>
  <section class="overflow-hidden bg-[#07080b] text-white">
    <div class="hero-bg mx-auto max-w-350 px-4 sm:px-6" :style="{
      '--hero-bg-desktop': `url(${heroBgDesktop})`,
      '--hero-bg-mobile': `url(${heroBgMobile})`,
    }">
      <div class="grid h-full items-stretch gap-8 pb-7 pt-8 md:pt-12 lg:grid-cols-[1fr_0.95fr] lg:gap-10 xl:gap-12">
        <!-- LEFT -->
        <div>
          <div
            class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70">
            <span class="h-2 w-2 rounded-full bg-violet-400"></span>

            Музика, що говорить за вас
          </div>

          <h1 class="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            <span class="block">
              Ваша історія.
            </span>

            <span class="bg-linear-to-r from-violet-400 via-violet-500 to-pink-400 bg-clip-text text-transparent">
              Наша музика.
            </span>
          </h1>

          <p class="mt-6 max-w-xl text-base leading-7 text-white/70 md:text-lg md:leading-8">
            Створимо унікальну пісню для будь-якої події —
            від дня народження до весілля,
            від визнання в коханні до пам’яті про близьких.
          </p>

          <!-- FEATURES -->
          <div class="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div v-for="feature in features" :key="feature.name" class="flex items-center gap-3">
              <img :src="feature.icon_path" alt="feature icon"
                class="h-7 w-7 object-contain md:h-9 md:w-9 lg:h-10 lg:w-10">

              <span class="text-sm text-white/85 md:text-base">
                {{ feature.name }}
              </span>
            </div>
          </div>

          <!-- BUTTONS -->
          <div class="mt-8 flex flex-col gap-5 xl:gap-6">
            <div class="flex flex-col gap-4 sm:flex-row">
              <button @click="isOrderContactOpen = true"
                class="inline-flex w-full items-center justify-center whitespace-nowrap rounded-2xl bg-linear-to-r from-violet-600 to-violet-500 px-5 py-4 text-center text-sm font-medium transition hover:scale-105 sm:w-auto sm:px-6 sm:text-base md:px-10">
                Замовити пісню
              </button>

              <!-- <button
                class="w-full rounded-2xl border border-white/10 bg-white/3 px-6 py-4 text-base transition hover:scale-105 hover:bg-white/5 sm:w-auto md:px-15 md:py-5 md:text-lg">
                Як це працює
              </button> -->
              <RouterLink to="/how-it-works"
                class="inline-flex w-full items-center justify-center whitespace-nowrap rounded-2xl border border-white/10 bg-white/3 px-6 py-4 text-center text-base transition hover:scale-105 hover:bg-white/5 sm:w-auto sm:px-6 sm:text-base md:px-10 md:py-4">
                Як це працює
              </RouterLink>
            </div>

            <div class="flex w-full items-center gap-3 sm:w-auto sm:gap-4">
              <div
                class="relative shrink-0 overflow-hidden rounded-2xl border border-violet-500/30 bg-violet-500/10 px-3 py-2 backdrop-blur-md sm:px-4">
                <span class="text-xl font-extrabold tracking-tight text-white/85 sm:text-3xl">
                  2200
                </span>

                <span class="ml-1.5 text-base font-semibold text-white/70 sm:ml-2 sm:text-2xl">
                  грн
                </span>

                <div
                  class="absolute left-2 right-2 top-1/2 h-0.5 -rotate-12 rounded-full bg-pink-500 shadow-[0_0_12px_rgba(236,72,153,0.9)] sm:h-1" />
              </div>

              <div class="flex text-3xl text-fuchsia-400 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)] sm:text-4xl">
                →
              </div>

              <div class="flex items-center gap-2 xl:px-4">
                <span class="text-2xl font-black text-white drop-shadow-[0_0_18px_rgba(168,85,247,0.9)] sm:text-3xl">
                  1300
                </span>

                <span class="pb-1 text-xl font-bold text-white/80 sm:text-2xl">
                  грн
                </span>
              </div>
            </div>
          </div>

          <!-- RATING -->
          <div class="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
            <h3 class="text-lg font-medium text-white">
              Відмінно
            </h3>

            <div class="flex items-center gap-1">
              <span class="h-5 w-5 bg-[#04a471]">
                <img :src="star" class="h-5 w-5" alt="Star">
              </span>

              <span class="h-5 w-5 bg-[#04a471]">
                <img :src="star" class="h-5 w-5" alt="Star">
              </span>

              <span class="h-5 w-5 bg-[#04a471]">
                <img :src="star" class="h-5 w-5" alt="Star">
              </span>

              <span class="h-5 w-5 bg-[#04a471]">
                <img :src="star" class="h-5 w-5" alt="Star">
              </span>

              <span class="h-5 w-5 bg-[linear-gradient(to_right,#04a471_0%,#04a471_60%,#d6d9d8_70%,#d6d9d8_100%)]">
                <img :src="star" class="h-5 w-5" alt="Star">
              </span>
            </div>

            <p class="text-sm font-medium text-white/85 sm:text-base">
              4.9 із 5 на основі 1200+ відгуків
            </p>
          </div>
        </div>

        <!-- RIGHT -->
        <div class="flex h-full flex-col justify-end lg:items-end">
          <!-- PLAYER -->
          <div
            class="relative w-full max-w-150 rounded-[20px] border border-[#1c1c1e] bg-white/4 px-3 py-3 backdrop-blur-xl ">
            <div class="flex min-w-0 flex-col gap-5 xl:items-center">
              <!-- PLAY -->
              <div
                class="grid w-full min-w-0 grid-cols-[64px_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-5 xl:flex-1">
                <button @click="toggleMainPlay"
                  class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-violet-600 transition hover:scale-105 hover:bg-violet-500 sm:h-16 sm:w-16">
                  <Transition mode="out-in" enter-active-class="transition duration-150 ease-out"
                    enter-from-class="scale-75" enter-to-class="scale-100"
                    leave-active-class="transition duration-150 ease-in" leave-from-class="scale-100"
                    leave-to-class="scale-75">
                    <!-- PLAY ICON -->
                    <svg v-if="!mainIsPlaying" key="play" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                      fill="white" class="h-11 w-11 translate-x-px sm:h-12 sm:w-12">
                      <path d="M8 5v14l11-7z" />
                    </svg>

                    <!-- PAUSE ICON -->
                    <svg v-else key="pause" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"
                      class="h-9 w-9 sm:h-10 sm:w-10">
                      <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                    </svg>
                  </Transition>
                </button>

                <!-- CENTER -->
                <div class="min-w-0">
                  <div class="mb-3 flex min-w-0 items-center justify-between gap-3 sm:gap-4">
                    <div class="min-w-0 truncate text-base font-medium text-white sm:text-lg">
                      {{ mainTrack?.title }}
                    </div>

                    <div class="shrink-0 text-sm text-white/60">
                      {{ duration }}
                    </div>
                  </div>

                  <!-- WAVEFORM -->
                  <div ref="mainWaveform" class="waveform h-17.5 w-full min-w-0 overflow-hidden rounded-xl"></div>
                </div>
              </div>

              <!-- RIGHT -->
              <div class="w-full">
                <button @click="isPlaylistOpen = !isPlaylistOpen"
                  class="flex w-full min-w-0 items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10 sm:text-base">
                  <span class="truncate">
                    Прослухати більше пісень
                  </span>

                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                    stroke="currentColor" class="h-6 w-6 shrink-0 text-white">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- PLAYLIST -->
            <Teleport to="body">
              <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0"
                enter-to-class="opacity-100" leave-active-class="transition duration-200 ease-in"
                leave-from-class="opacity-100" leave-to-class="opacity-0">
                <div v-if="isPlaylistOpen"
                  class="fixed inset-0 z-9999 flex items-center justify-center bg-black/80 p-4">
                  <div class="absolute inset-0" @click="isPlaylistOpen = false"></div>

                  <!-- MODAL -->
                  <Transition enter-active-class="transition duration-300 ease-out"
                    enter-from-class="opacity-0 scale-90 translate-y-6"
                    enter-to-class="opacity-100 scale-100 translate-y-0"
                    leave-active-class="transition duration-200 ease-in"
                    leave-from-class="opacity-100 scale-100 translate-y-0"
                    leave-to-class="opacity-0 scale-90 translate-y-6">
                    <div
                      class="relative z-10 flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-4xl border border-white/10 bg-[#111214] shadow-[0_0_36px_rgba(139,92,246,0.18)]">
                      <!-- HEADER -->
                      <div class="flex items-center justify-between border-b border-white/10 px-6 py-5">
                        <h3 class="text-xl font-semibold text-white">
                          Оберіть пісню
                        </h3>

                        <button @click="isPlaylistOpen = false"
                          class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 transition hover:bg-white/10">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                            stroke="currentColor" class="h-5 w-5 text-white">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>

                      <!-- MODAL PLAYER -->
                      <div class="border-b border-white/10 px-6 py-5">
                        <div class="flex items-center gap-5">
                          <!-- PLAY -->
                          <button @click="toggleModalPlay"
                            class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-violet-600 transition hover:scale-105 hover:bg-violet-500">
                            <!-- PLAY -->
                            <svg v-if="!modalIsPlaying" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                              fill="white" class="h-10 w-10 translate-x-px">
                              <path d="M8 5v14l11-7z" />
                            </svg>

                            <!-- PAUSE -->
                            <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"
                              class="h-9 w-9">
                              <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                            </svg>
                          </button>

                          <!-- CENTER -->
                          <div class="min-w-0 flex-1">
                            <div class="mb-3 text-lg font-medium text-white">
                              {{ modalTrack.title }}
                            </div>

                            <div ref="modalWaveform" class="waveform h-17.5 w-full overflow-hidden rounded-xl"></div>
                          </div>
                        </div>
                      </div>

                      <!-- TRACKS -->
                      <div class="min-h-0 flex-1 overflow-y-auto">
                        <button v-for="track in tracks" :key="track.title" @click="changeModalTrack(track)"
                          class="flex w-full items-center justify-between border-b border-white/5 px-6 py-5 text-left transition last:border-none hover:bg-white/5"
                          :class="modalTrack?.title === track.title
                            ? 'bg-violet-500/10'
                            : ''
                            ">
                          <div class="flex min-w-0 items-center gap-4">
                            <!-- ACTIVE ICON -->
                            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full" :class="modalTrack?.title === track.title
                              ? 'bg-violet-500'
                              : 'bg-white/5'
                              ">
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                stroke="currentColor" class="h-5 w-5 text-white/70">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 19V6l12-2v13" />
                                <circle cx="6" cy="18" r="3" />
                                <circle cx="18" cy="16" r="3" />
                              </svg>
                            </div>

                            <!-- TEXT -->
                            <div>
                              <div class="text-base sm:text-lg font-medium text-white">
                                {{ track.title }}
                              </div>

                              <div class="mt-1 truncate text-xs sm:text-sm text-white/50">
                                MelodySoul Original
                              </div>
                            </div>
                          </div>

                          <!-- DURATION -->
                          <div class="shrink-0 text-sm text-white/50">
                            {{ track.duration || '...' }}
                          </div>
                        </button>
                      </div>
                    </div>
                  </Transition>
                </div>
              </Transition>
            </Teleport>
          </div>
        </div>
      </div>
    </div>
    <OrderContactModal v-model:open="isOrderContactOpen" />
  </section>
</template>

<style scoped>
.waveform :deep(wave) {
  border-radius: 999px;
  overflow: hidden;
}

.waveform :deep(canvas) {
  border-radius: 16px;
}

.hero-bg {
  background-image:
    linear-gradient(to bottom,
      rgba(7, 8, 11, 0.25) 0%,
      rgba(7, 8, 11, 0.5) 55%,
      #07080b 100%),
    linear-gradient(to right,
      rgba(7, 8, 11, 0.85) 0%,
      rgba(7, 8, 11, 0.35) 45%,
      rgba(7, 8, 11, 0.8) 100%),
    var(--hero-bg-mobile);

  background-position:
    center,
    center,
    center top;

  background-repeat: no-repeat;

  background-size:
    cover,
    cover,
    100% auto;
}

@media (min-width: 768px) {
  .hero-bg {
    background-image:
      radial-gradient(ellipse at right center,
        rgba(7, 8, 11, 0) 0%,
        rgba(7, 8, 11, 0.22) 42%,
        rgba(7, 8, 11, 0.86) 78%,
        #07080b 100%),
      linear-gradient(to right,
        #07080b 0%,
        rgba(7, 8, 11, 0.9) 18%,
        rgba(7, 8, 11, 0.25) 42%,
        rgba(7, 8, 11, 0.05) 68%,
        #07080b 100%),
      linear-gradient(to bottom,
        rgba(7, 8, 11, 0) 45%,
        rgba(7, 8, 11, 0.65) 82%,
        #07080b 100%),
      var(--hero-bg-desktop);

    background-position:
      center,
      center,
      center,
      right top;

    background-repeat: no-repeat;

    background-size:
      cover,
      cover,
      cover,
      max(1200px, 65vw) auto;
  }
}
</style>