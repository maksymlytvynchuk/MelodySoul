<script setup>
import heroBg from '@/assets/images/hero/HeroBackground.png'
import musicIcon from '@/assets/images/hero/music.png'
import artistIcon from '@/assets/images/hero/artists.png'
import confidentialityIcon from '@/assets/images/hero/confidentiality.png'
import qualityIcon from '@/assets/images/hero/term_and_quality.png'
import song from '@/assets/audio/audio.mp3'
import star from '@/assets/images/hero/star.png'

const features = [
  { name: '100% оригінальна музика', icon_path: musicIcon },
  { name: 'Професійні артисти', icon_path: artistIcon },
  { name: 'Конфіденційно та безпечно', icon_path: confidentialityIcon },
  { name: 'Швидко та якісно', icon_path: qualityIcon },
]

import { ref, onMounted } from 'vue'
import WaveSurfer from 'wavesurfer.js'

const waveform = ref(null)
const wavesurfer = ref(null)
const isPlaying = ref(false)
const currentTime = ref('0:00')
const duration = ref('0:00')

const avatars = [
  'https://i.pravatar.cc/40?img=1',
  'https://i.pravatar.cc/40?img=2',
  'https://i.pravatar.cc/40?img=3',
  'https://i.pravatar.cc/40?img=4'
]

onMounted(() => {
  wavesurfer.value = WaveSurfer.create({
  container: waveform.value,
  waveColor: '#6d6a6e',
  progressColor: '#5c5189',

  cursorColor: 'transparent',

  barWidth: 2,
  barGap: 2,

  height: 70,

  responsive: true,

  minPxPerSec: 30,
  fillParent: true,
  autoscroll: false,
  })

  wavesurfer.value.load(song)

  wavesurfer.value.on('ready', () => {
    duration.value = formatTime(wavesurfer.value.getDuration())
  })

  wavesurfer.value.on('audioprocess', () => {
    currentTime.value = formatTime(wavesurfer.value.getCurrentTime())
  })
  wavesurfer.value.on('finish', () => {
    isPlaying.value = false
  })
})

const togglePlay = () => {
  if (!wavesurfer.value) return
  wavesurfer.value.playPause()
  isPlaying.value = !isPlaying.value
}

function formatTime(sec) {
  const minutes = Math.floor(sec / 60)
  const seconds = Math.floor(sec % 60).toString().padStart(2, '0')
  return `${minutes}:${seconds}`
}
</script>

<template>
  <section class=" overflow-hidden bg-[#07080b] text-white">

    <div class="mx-auto max-w-475 px-6 "
      :style="{
        backgroundImage: 
          `linear-gradient(
            to right, 
            #07080b 0%,
            transparent 20%,
            transparent 80%,
            #07080b 100%
          ), 
          linear-gradient(
            to bottom,
            rgba(7,8,11,0) 60%,
            rgba(7,8,11,0.6) 85%,
            #07080b 100%
          ),
          url(${heroBg})`,
        backgroundPosition: 'right top',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '70% auto'
      }">
      <div
        class="grid h-full items-stretch gap-16 lg:grid-cols-2 md:grid-cols-1 pt-16 pb-7"

      >

        <!-- Left -->
        <div>

          <div
            class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70"
          >
            <span class="h-2 w-2 rounded-full bg-violet-400"></span>
            Музика, що говорить за вас
          </div>

          <h1 class="mt-8 font-semibold leading-tight text-3xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl">
            <span class="block">Ваша історія.</span>

            <span
              class="bg-linear-to-r from-violet-400 via-violet-500 to-pink-400 bg-clip-text text-transparent"
            >
              Наша музика.
            </span>
          </h1>

          <p class="mt-8 max-w-xl sm:text-base md:text-lg lg:text-xl leading-8 text-white/70">
            Створимо унікальну пісню для будь-якої події —
            від дня народження до весілля,
            від визнання в коханні до пам’яті про близьких.
          </p>

          <!-- Features -->
          <div class="mt-10 grid gap-8 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-4">

            <div
              v-for="feature in features"
              :key="feature"
              class="flex items-center gap-2"
            >

              <img :src="feature.icon_path" alt="feature icon" class="sm:h-7 sm:w-7 md:h-10 md:w-10 lg:h-12 lg:w-12 xl:h-15 xl:w-15 object-contain">

              <span class="text-sm md:text-base lg:text-base xl:text-lg text-white/85">
                {{ feature.name }}
              </span>
            </div>

          </div>

          <!-- Buttons -->
          <div class="mt-10 flex flex-row items-center gap-6">
            <!-- Buttons -->
            <div class="flex flex-col gap-4 sm:flex-row">
              <button
                class="rounded-2xl bg-linear-to-r from-violet-600 to-violet-500 px-15 py-5 text-lg font-medium transition hover:scale-105"
              >
                Замовити пісню
              </button>

              <button
                class="rounded-2xl border border-white/10 bg-white/3 px-15 py-5 text-lg transition hover:scale-105 hover:bg-white/5"
              >
                Як це працює
              </button>
            </div>

            <!-- Discount block -->
            <div class="flex items-center gap-5">
              <!-- Old price -->
              <div
                class="relative overflow-hidden rounded-2xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 backdrop-blur-md"
              >
                <span class="text-3xl font-extrabold tracking-tight text-white/85">
                  2200
                </span>

                <span class="ml-2 text-2xl font-semibold text-white/70">
                  грн
                </span>

                <!-- Pink strike -->
                <div
                  class="absolute left-2 right-2 top-1/2 h-1 -rotate-12 rounded-full bg-pink-500 shadow-[0_0_12px_rgba(236,72,153,0.9)]"
                />
              </div>

              <!-- Arrow -->
              <div
                class="text-4xl text-fuchsia-400 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]"
              >
                →
              </div>

              <!-- New price -->
              <div class="flex items-end gap-2">
                <span
                  class="text-3xl font-black text-white drop-shadow-[0_0_18px_rgba(168,85,247,0.9)]"
                >
                  1300
                </span>

                <span class="pb-1 text-2xl font-bold text-white/80">
                  грн
                </span>
              </div>
            </div>
          </div>
          <div class="mt-5 flex items-center gap-4">
            <h3 class="text-lg font-medium text-white">Відмінно</h3>
            <div class="flex items-center gap-1">
              <span class="h-5 w-5 bg-[#04a471]"><img :src="star" class="h-5 w-5" alt="Star"></span>
              <span class="h-5 w-5 bg-[#04a471]"><img :src="star" class="h-5 w-5" alt="Star"></span>
              <span class="h-5 w-5 bg-[#04a471]"><img :src="star" class="h-5 w-5" alt="Star"></span>
              <span class="h-5 w-5 bg-[#04a471]"><img :src="star" class="h-5 w-5" alt="Star"></span>
              <span class="h-5 w-5 bg-[linear-gradient(to_right,#04a471_0%,#04a471_60%,#d6d9d8_70%,#d6d9d8_100%)]"><img :src="star" class="h-5 w-5" alt="Star"></span>
            </div>
            <p class="text-base font-medium text-white/85">4.9 із 5 на основі 1200+ відгуків</p>
          </div>

        </div>

        <!-- Right -->
        <div class="flex flex-col justify-end h-full">

          <!-- <div
            class="relative  overflow-hidden rounded-[40px] border border-white/10 bg-[#0B1020]"
          > -->
          <div
            class="w-full rounded-[10px] border border-[#1c1c1e] bg-white/4 px-5 py-5 backdrop-blur-xl"
          >
            <div class="flex items-center gap-5">

              <!-- Play button -->
              <button
                @click="togglePlay"
                class="flex h-18 w-18 shrink-0 items-center justify-center rounded-full bg-violet-600 hover:bg-violet-500 hover:scale-105 transition"
              >
                <Transition
                  mode="out-in"
                  enter-active-class="transition duration-150 ease-out"
                  enter-from-class="scale-75"
                  enter-to-class="scale-100"
                  leave-active-class="transition duration-150 ease-in"
                  leave-from-class="scale-100"
                  leave-to-class="scale-75"
                >
                  <!-- Play -->
                  <svg
                    v-if="!isPlaying"
                    key="play"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    class="h-12 w-12 translate-x-px"
                  >
                    <path d="M8 5v14l11-7z"/>
                  </svg>

                  <!-- Pause -->
                  <svg
                    v-else
                    key="pause"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    class="h-10 w-10"
                  >
                    <path d="M6 5h4v14H6zm8 0h4v14h-4z"/>
                  </svg>
                </Transition>
              </button>

              <!-- Center -->
              <div class="min-w-0 flex-1">

                <!-- Top row -->
                <div class="mb-3 flex items-center justify-between gap-4">

                  <div class="truncate text-lg font-medium text-white">
                    Пісня для коханої
                  </div>

                  <div class="shrink-0 text-sm text-white/60">
                    {{ duration }}
                  </div>

                </div>

                <!-- Waveform -->
                <div
                  ref="waveform"
                  class="waveform h-17.5 w-full overflow-hidden rounded-xl"
                ></div>

              </div>

              <!-- Right -->
              <div class="hidden shrink-0 items-center gap-4 lg:flex">

                <!-- Avatars -->
                <div class="flex -space-x-3">

                  <img
                    v-for="(img, i) in avatars"
                    :key="i"
                    :src="img"
                    class="h-10 w-10 rounded-full border-2 border-[#0B1020] object-cover"
                  />

                </div>

                <!-- Rating -->
                <div class="flex items-center gap-1 text-sm">

                  <span class="text-yellow-400">★</span>

                  <span class="font-medium text-white">
                    5.0
                  </span>

                  <span class="text-white/50">
                    (320)
                  </span>

                </div>

              </div>

            </div>
          </div>

        </div>

      </div>


    </div>
  </section>
</template>

<style scoped>
.waveform ::v-deep wave {
  border-radius: 999px;
  overflow: hidden;
}

.waveform ::v-deep canvas {
  filter: blur(0.2px);
  transform: translateZ(0);
  border-radius: 16px;
}
</style>