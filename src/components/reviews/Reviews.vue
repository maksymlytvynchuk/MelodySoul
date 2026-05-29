<script setup>
import { computed, ref } from 'vue'

const activePage = ref(0)

const reviews = [
  {
    name: 'Ірина та Олег',
    type: 'Весільна пісня',
    avatar: 'https://i.pravatar.cc/80?img=47',
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=220&q=80',
    text: 'Це було неймовірно! Пісня для нашого першого танцю зворушила до сліз усіх гостей. Дякуємо MelodySoul!',
    date: '2 дні тому',
  },
  {
    name: 'Марія',
    type: 'Пісня для мами',
    avatar: 'https://i.pravatar.cc/80?img=32',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=220&q=80',
    text: 'Подарувала мамі на день народження. Вона плакала від щастя. Дуже професійний підхід і неймовірний результат!',
    date: '5 днів тому',
  },
  {
    name: 'Андрій',
    type: 'Пісня для коханої',
    avatar: 'https://i.pravatar.cc/80?img=12',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=220&q=80',
    text: 'Хотів зробити незвичне освідчення. Пісня вийшла дуже особистою, теплою і саме такою, як я уявляв.',
    date: '1 тиждень тому',
  },
  {
    name: 'Олена',
    type: 'Річниця',
    avatar: 'https://i.pravatar.cc/80?img=44',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=220&q=80',
    text: 'Замовляла пісню на річницю. Дуже сподобалось, що врахували всі деталі нашої історії.',
    date: '2 тижні тому',
  },
]

const reviewsPerPage = 2

const mobilePagesCount = computed(() => {
  return Math.ceil(reviews.length / reviewsPerPage)
})

const visibleMobileReviews = computed(() => {
  const start = activePage.value * reviewsPerPage

  return reviews.slice(start, start + reviewsPerPage)
})
</script>

<template>
  <section id="reviews" class="mx-auto mt-6 mb-6 max-w-475 px-4 sm:px-6">
    <div class="flex items-center justify-between gap-4">
      <h2 class="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
        Відгуки клієнтів
      </h2>

      <button
        class="group flex shrink-0 items-center gap-2 text-sm font-medium text-white/85 transition hover:text-white sm:text-base"
      >
        Дивитися всі

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-5 w-5 transition group-hover:translate-x-1"
        >
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </button>
    </div>

    <!-- Mobile -->
    <div class="mt-5 md:hidden">
      <div class="grid gap-3">
        <article
          v-for="review in visibleMobileReviews"
          :key="review.name"
          class="rounded-xl border border-white/5 bg-[#111317]/90 p-4 shadow-[0_14px_40px_rgba(0,0,0,0.3)]"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex min-w-0 items-center gap-3">
              <img
                :src="review.avatar"
                :alt="review.name"
                class="h-11 w-11 shrink-0 rounded-full object-cover"
              >

              <div class="min-w-0">
                <h3 class="truncate text-base font-semibold text-white">
                  {{ review.name }}
                </h3>

                <p class="truncate text-sm text-white/50">
                  {{ review.type }}
                </p>
              </div>
            </div>

            <img
              :src="review.image"
              :alt="review.type"
              class="h-16 w-16 shrink-0 rounded-xl object-cover"
            >
          </div>

          <div class="mt-4 flex gap-1 text-lg leading-none text-yellow-400">
            <span v-for="star in 5" :key="star">★</span>
          </div>

          <p class="mt-4 text-base leading-7 text-white/70">
            {{ review.text }}
          </p>

          <p class="mt-4 text-sm text-white/40">
            {{ review.date }}
          </p>
        </article>
      </div>

      <div class="mt-5 flex justify-center gap-2">
        <button
          v-for="page in mobilePagesCount"
          :key="page"
          @click="activePage = page - 1"
          class="h-2.5 rounded-full transition"
          :class="
            activePage === page - 1
              ? 'w-6 bg-violet-500'
              : 'w-9 bg-white/15 hover:bg-white/25'
          "
          :aria-label="`Сторінка ${page}`"
        ></button>
      </div>
    </div>

    <!-- Tablet / Desktop -->
    <div class="mt-6 hidden gap-5 md:grid md:grid-cols-2 xl:grid-cols-4">
      <article
        v-for="review in reviews"
        :key="review.name"
        class="flex h-full flex-col rounded-xl border border-white/5 bg-[#111317]/90 p-5 shadow-[0_14px_40px_rgba(0,0,0,0.22)] transition hover:-translate-y-1 hover:bg-[#151820]"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="flex min-w-0 items-center gap-3">
            <img
              :src="review.avatar"
              :alt="review.name"
              class="h-12 w-12 shrink-0 rounded-full object-cover"
            >

            <div class="min-w-0">
              <h3 class="truncate text-lg font-semibold text-white">
                {{ review.name }}
              </h3>

              <p class="truncate text-sm text-white/50">
                {{ review.type }}
              </p>
            </div>
          </div>

          <img
            :src="review.image"
            :alt="review.type"
            class="h-16 w-16 shrink-0 rounded-xl object-cover"
          >
        </div>

        <div class="mt-5 flex gap-1 text-lg leading-none text-yellow-400">
          <span v-for="star in 5" :key="star">★</span>
        </div>

        <p class="mt-4 flex-1 text-base leading-7 text-white/70">
          {{ review.text }}
        </p>

        <p class="mt-5 text-sm text-white/40">
          {{ review.date }}
        </p>
      </article>
    </div>
  </section>
</template>