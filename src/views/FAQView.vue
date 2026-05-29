<script setup>
import { ref } from 'vue'
import Navbar from '@/components/layout/Navbar2.vue'
import Footer from '@/components/footer/Footer.vue'

const faqItems = [
  {
    number: '1',
    title: 'Скільки часу створюється пісня?',
    content: [
      'Зазвичай створення пісні займає від 1 до 3 днів залежно від складності, побажань та обраного стилю.',
      'Ми завжди намагаємося працювати максимально швидко, не втрачаючи якості та емоційності треку.',
    ],
  },
  {
    number: '2',
    title: 'Чи можна внести правки?',
    content: [
      'Так, звичайно.',
      'Ми враховуємо ваші побажання та за потреби можемо внести зміни, щоб пісня повністю вам сподобалась.',
    ],
  },
  {
    number: '3',
    title: 'Чи можна замовити пісню анонімно?',
    content: [
      'Так.',
      'Ми гарантуємо повну конфіденційність - ваша історія, деталі та особисті побажання залишаються тільки між нами.',
    ],
  },
  {
    number: '4',
    title: 'Ви продаєте готові треки?',
    content: [
      'Так, у нас також є готові треки з повними правами на використання та викуп.',
      'Це чудовий варіант, якщо вам потрібна якісна музика вже зараз.',
    ],
  },
  {
    number: '5',
    title: 'У яких жанрах ви працюєте?',
    content: [
      'Ми створюємо пісні у різних стилях:',
      'Pop',
      'Hip-Hop / Rap',
      'R&B',
      'Rock / Alternative',
      'Lo-fi / Chill',
      'Dance / Club',
      'Ліричні балади',
      'Acoustic',
      'А якщо ви не знаєте, який стиль обрати - ми допоможемо підібрати жанр саме під вашу історію та емоції.',
    ],
    listStart: 1,
    listEnd: 8,
  },
  {
    number: '6',
    title: 'Чи можна термінове замовлення?',
    content: [
      'Так, можна.',
      'Якщо пісня потрібна терміново - просто напишіть нам, і ми обговоримо швидкі терміни виконання.',
    ],
  },
  {
    number: '7',
    title: 'Як я отримаю готову пісню?',
    content: [
      'Готова пісня буде відправлена вам у особистий діалог у зручному для вас месенджері.',
      'Ми залишаємося на звʼязку на кожному етапі створення треку.',
    ],
  },
]

const openItems = ref(new Set())

const isListLine = (item, index) => {
  return typeof item.listStart === 'number' && index >= item.listStart && index <= item.listEnd
}

const toggleItem = (number) => {
  const nextItems = new Set(openItems.value)

  if (nextItems.has(number)) {
    nextItems.delete(number)
  } else {
    nextItems.add(number)
  }

  openItems.value = nextItems
}
</script>

<template>
  <section class="relative overflow-hidden bg-[#07080b] text-white">
    <Navbar />

    <div class="pointer-events-none absolute inset-0">
      <div class="absolute left-[-12%] top-24 h-110 w-110 rounded-full bg-violet-600/12 blur-[130px]"></div>
      <div class="absolute right-[-8%] top-28 h-140 w-140 rounded-full bg-fuchsia-500/10 blur-[150px]"></div>
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_48%)]"></div>
    </div>

    <div class="relative mx-auto max-w-350 px-4 pt-12 sm:px-6 lg:pt-16">
      <div class="max-w-4xl">
        <h1 class="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          FAQ — Часті запитання
        </h1>

        <p class="mt-6 max-w-3xl text-base leading-7 text-white/70 md:text-lg md:leading-8">
          Відповіді на найпоширеніші запитання про створення пісень на замовлення.
        </p>
      </div>

      <div class="mt-10 grid gap-4">
        <article
          v-for="item in faqItems"
          :key="item.number"
          class="grid min-h-28 grid-cols-[48px_minmax(0,1fr)_40px] gap-3 rounded-xl border border-white/10 bg-[#10131a]/75 px-4 py-4 transition hover:border-violet-400/35 hover:bg-[#121722]/80 sm:grid-cols-[64px_minmax(0,1fr)_44px] sm:gap-5 sm:px-6 sm:py-5"
        >
          <div
            class="flex h-11 w-11 items-center justify-center self-center rounded-full bg-violet-600 text-base font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.5)] sm:h-12 sm:w-12 sm:text-lg"
          >
            {{ item.number }}
          </div>

          <div class="min-w-0 self-center">
            <h2 class="text-lg font-semibold leading-tight text-white md:text-xl">
              {{ item.title }}
            </h2>

            <div
              :id="`faq-answer-${item.number}`"
              v-show="openItems.has(item.number)"
              class="mt-3 max-w-3xl space-y-1 text-sm leading-6 text-white/65 md:text-base md:leading-7"
            >
              <p
                v-for="(line, index) in item.content"
                :key="line"
                :class="isListLine(item, index) ? 'flex items-center gap-3' : ''"
              >
                <span
                  v-if="isListLine(item, index)"
                  class="text-violet-400"
                >
                  ♪
                </span>

                <span>{{ line }}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            class="flex h-10 w-10 items-center justify-center self-center justify-self-end rounded-full text-2xl leading-none text-violet-400 transition hover:bg-violet-500/10 hover:text-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500/70"
            :aria-expanded="openItems.has(item.number)"
            :aria-controls="`faq-answer-${item.number}`"
            @click="toggleItem(item.number)"
          >
            <span
              class="block transition-transform duration-200"
              :class="openItems.has(item.number) ? 'rotate-180' : ''"
              aria-hidden="true"
            >
              ˅
            </span>

            <span class="sr-only">Показати або сховати відповідь</span>
          </button>
        </article>
      </div>
    </div>

    <Footer />
  </section>
</template>