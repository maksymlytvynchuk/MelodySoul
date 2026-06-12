<script setup>
import { ref } from 'vue'

import OrderContactModal from '@/components/order_card/OrderContactModal.vue'

const isOrderContactOpen = ref(false)
</script>

<template>
  <section class="mx-auto mb-6 mt-6 max-w-350 px-4 sm:px-6">
    <div class="rounded-xl border border-white/10 bg-[#10131a]/75 px-5 py-7 text-center sm:px-8 sm:py-8">
      <h2 class="text-2xl font-semibold text-white md:text-3xl">
        Готові створити свою пісню?
      </h2>

      <p class="mt-3 text-sm leading-6 text-white/60 md:text-base">
        Розкажіть нам свою історію, а ми перетворимо її на музику.
      </p>

      <button
        @click="isOrderContactOpen = true"
        class="mt-6 inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:scale-105 hover:from-violet-500 hover:to-violet-400 md:px-9 md:text-base"
      >
        Замовити пісню
      </button>
    </div>

    <OrderContactModal v-model:open="isOrderContactOpen" />
  </section>
</template>