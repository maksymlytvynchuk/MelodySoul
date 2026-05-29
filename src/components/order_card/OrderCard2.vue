<script setup>
import { ref } from 'vue'

import OrderContactModal from '@/components/order_card/OrderContactModal.vue'

const isOrderContactOpen = ref(false)
</script>

<template>
    <section class="mx-auto mt-8 mb-8 max-w-475 px-4 sm:px-6">
        <div class="mt-8 rounded-xl border border-white/10 bg-[#10131a]/75 px-6 py-9 text-center sm:px-8">
            <h2 class="text-3xl font-semibold text-white md:text-4xl">
                Готові створити свою пісню?
            </h2>

            <p class="mt-3 text-base text-white/60 md:text-lg">
                Розкажіть нам свою історію, а ми перетворимо її на музику.
            </p>

            <button @click="isOrderContactOpen = true"
                class="mt-7 rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-10 py-4 text-base font-semibold text-white transition hover:scale-105 hover:from-violet-500 hover:to-violet-400">
                Замовити пісню
            </button>
        </div>
        <OrderContactModal v-model:open="isOrderContactOpen" />
    </section>
</template>