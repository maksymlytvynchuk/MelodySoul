<script setup>
import { ref } from 'vue'
// import { N } from 'vue-router/dist/useApi-D6ckOsFy.js'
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
      <div class="absolute left-[-12%] top-24 h-[440px] w-[440px] rounded-full bg-violet-600/[0.12] blur-[130px]"></div>
      <div class="absolute right-[-8%] top-28 h-[540px] w-[540px] rounded-full bg-fuchsia-500/10 blur-[150px]"></div>
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_48%)]"></div>
    </div>

    <div class="relative mx-auto max-w-475 px-4 py-14 sm:px-6 lg:py-20">
      <div class="max-w-4xl">
        <h1 class="text-5xl font-bold tracking-tight text-white md:text-7xl">
          FAQ — Часті запитання
        </h1>

        <p class="mt-8 max-w-3xl text-lg leading-8 text-white/70 md:text-2xl md:leading-10">
          Відповіді на найпоширеніші запитання про створення пісень на замовлення.
        </p>
      </div>

      <div class="mt-16 grid gap-4">
        <article
          v-for="item in faqItems"
          :key="item.number"
          class="grid min-h-[140px] grid-cols-[54px_minmax(0,1fr)_44px] gap-4 rounded-xl border border-white/10 bg-[#10131a]/75 px-5 py-5 transition hover:border-violet-400/[0.35] hover:bg-[#121722]/80 sm:grid-cols-[72px_minmax(0,1fr)_88px_44px] sm:items-start sm:gap-6 sm:px-6"
        >
          <div
            class="flex h-12 w-12 items-center self-center justify-center rounded-full bg-violet-600 text-lg font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.5)] sm:h-14 sm:w-14 sm:text-xl"
          >
            {{ item.number }}
          </div>

          <div class="min-w-0">
            <h2 class="text-xl font-semibold leading-tight text-white md:text-2xl">
              {{ item.title }}
            </h2>

            <div
              :id="`faq-answer-${item.number}`"
              v-show="openItems.has(item.number)"
              class="mt-3 max-w-3xl space-y-1 text-base leading-7 text-white/65 md:text-lg"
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

          <!-- <div class="hidden justify-self-end sm:block">
            <div class="flex h-20 w-20 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/[0.03] text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
              icon
            </div>
          </div> -->

          <button
            type="button"
            class="col-start-3 row-start-1 flex h-10 w-10 items-center justify-center justify-self-end rounded-full text-3xl leading-none text-violet-400 transition hover:bg-violet-500/10 hover:text-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500/70 sm:col-start-4"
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