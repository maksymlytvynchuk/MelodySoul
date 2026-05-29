<script setup>
import { ref } from 'vue'

import MusicIcon from '@/assets/images/hero/music.png'

import OrderContactModal from '@/components/order_card/OrderContactModal.vue'

const isOrderContactOpen = ref(false)
// import InstagramIcon from '@/assets/images/footer/Instagram_black.svg'
// import TelegramIcon from '@/assets/images/footer/Telegram_black.svg'
// import ViberIcon from '@/assets/images/footer/Viber_black.svg'
// import WhatsappIcon from '@/assets/images/footer/Whatsapp_black.svg'

// const isFlipped = ref(false)


// const contactMethods = [
//     { label: 'Instagram', value: 'instagram', icon: InstagramIcon },
//     { label: 'Telegram', value: 'telegram', icon: TelegramIcon },
//     { label: 'Viber', value: 'viber', icon: ViberIcon },
//     { label: 'WhatsApp', value: 'whatsapp', icon: WhatsappIcon },
// ]

// const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzeVZKCOGEkbSR8IXD9qfB66Bw7QXoxLLpXxdQ_zNXXqctPemzKjxU487WAkyFa8Vi6-Q/exec'

// const isSubmitting = ref(false)
// const submitError = ref('')
// const submitSuccess = ref(false)

// const form = ref({
//     fullName: '',
//     phone: '',
//     contactMethod: 'telegram',
// })

// const handlePhoneInput = () => {
//     form.value.phone = form.value.phone
//         .replace(/\D/g, '')
//         .slice(0, 12)
// }

// const normalizePhone = (phone) => {
//     const digits = phone.replace(/\D/g, '')

//     if (digits.length === 10 && digits.startsWith('0')) {
//         return `38${digits}`
//     }

//     return digits
// }

// const isPhoneValid = (phone) => {
//     const normalizedPhone = normalizePhone(phone)

//     return /^380\d{9}$/.test(normalizedPhone)
// }

// const submitOrder = async () => {
//     submitError.value = ''
//     submitSuccess.value = false

//     if (!form.value.fullName.trim()) {
//         submitError.value = 'Вкажіть імʼя та прізвище'
//         return
//     }

//     if (!isPhoneValid(form.value.phone)) {
//         submitError.value = 'Вкажіть коректний номер телефону'
//         return
//     }

//     isSubmitting.value = true

//     try {
//         await fetch(GOOGLE_SCRIPT_URL, {
//             method: 'POST',
//             mode: 'no-cors',
//             headers: {
//                 'Content-Type': 'text/plain;charset=utf-8',
//             },
//             body: JSON.stringify({
//                 fullName: form.value.fullName.trim(),
//                 phone: normalizePhone(form.value.phone),
//                 contactMethod: form.value.contactMethod,
//             }),
//         })

//         submitSuccess.value = true

//         form.value = {
//             fullName: '',
//             phone: '',
//             contactMethod: 'telegram',
//         }
//     } catch {
//         submitError.value = 'Не вдалося відправити заявку. Спробуйте ще раз.'
//     } finally {
//         isSubmitting.value = false
//     }
// }
</script>

<template>
    <section class="mx-auto mt-8 mb-8 max-w-475 px-4 sm:px-6">
        <div class="order-card-perspective mx-auto max-w-3xl">
            <div class="order-card-inner" :class="{ 'is-flipped': isFlipped }">
                <!-- FRONT -->
                <div
                    class="order-card-face rounded-[22px] border border-white/5 bg-[#111317] p-5 shadow-[0_18px_70px_rgba(0,0,0,0.35)] sm:p-8 lg:p-10">
                    <div class="grid min-h-55 items-center gap-8 md:grid-cols-[1fr_220px]">
                        <div>
                            <h2 class="max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                                Готові замовити свою пісню?
                            </h2>

                            <p class="mt-4 max-w-md text-base leading-7 text-white/60 sm:text-lg">
                                Подаруйте незабутні емоції собі та своїм близьким.
                            </p>

                            <button @click="isOrderContactOpen = true"
                                class="mt-7 w-full rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-6 py-4 text-base font-semibold text-white transition hover:scale-[1.02] hover:from-violet-500 hover:to-violet-400 sm:w-auto sm:min-w-65">
                                Замовити пісню
                            </button>
                        </div>

                        <div class="hidden justify-start md:flex">
                            <div class="text-violet-500 drop-shadow-[0_0_28px_rgba(139,92,246,0.75)]">
                                <img :src="MusicIcon" alt="Music Icon" class="h-50 w-50 object-contain">
                                <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                                    stroke-linejoin="round" class="h-36 w-36">
                                    <path d="M9 18V5l12-2v13" />
                                    <circle cx="6" cy="18" r="3" />
                                    <circle cx="18" cy="16" r="3" />
                                </svg> -->
                            </div>
                        </div>
                    </div>
                </div>

                <!-- BACK -->
                <!-- <div
                    class="order-card-face order-card-back rounded-[22px] border border-white/5 bg-[#111317] p-5 shadow-[0_18px_70px_rgba(0,0,0,0.35)] sm:p-8 lg:p-10">
                    <form @submit.prevent="submitOrder" class="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
                        <div>
                            <h2 class="text-2xl font-bold text-white sm:text-3xl">
                                Залиште контакти
                            </h2>

                            <p class="mt-3 text-base leading-7 text-white/60">
                                Ми звʼяжемось із вами та уточнимо деталі майбутньої пісні.
                            </p>

                            <button type="button" @click="isFlipped = false"
                                class="mt-6 text-sm font-medium text-violet-300 transition hover:text-violet-200">
                                Повернутись назад
                            </button>
                        </div>

                        <div class="grid gap-4">
                            <label class="grid gap-2">
                                <span class="text-sm font-medium text-white/70">
                                    Імʼя та прізвище
                                </span>

                                <input v-model="form.fullName" required type="text" placeholder="Ваше імʼя"
                                    class="h-12 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/35 focus:border-violet-400">
                            </label>

                            <label class="grid gap-2">
                                <span class="text-sm font-medium text-white/70">
                                    Номер телефону
                                </span>

                                <input v-model="form.phone" required type="text" inputmode="numeric" pattern="[0-9]*"
                                    maxlength="12" placeholder="380XXXXXXXXX" @input="handlePhoneInput"
                                    class="h-12 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/35 focus:border-violet-400">
                            </label>

                            <div class="grid gap-3">
                                <span class="text-sm font-medium text-white/70">
                                    Де зручно спілкуватись?
                                </span>

                                <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    <button v-for="method in contactMethods" :key="method.value" type="button"
                                        @click="form.contactMethod = method.value"
                                        class="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition"
                                        :class="form.contactMethod === method.value
                                                ? 'border-violet-400 bg-violet-500/20 text-white'
                                                : 'border-white/10 bg-white/[0.04] text-white/65 hover:bg-white/[0.07]'
                                            ">
                                        <span class="flex h-8 w-8 items-center justify-center rounded-full bg-white/80">
                                            <img :src="method.icon" :alt="method.label" class="h-4 w-4 object-contain">
                                        </span>

                                        {{ method.label }}
                                    </button>
                                    <p v-if="submitError" class="text-sm text-red-400">
                                        {{ submitError }}
                                    </p>

                                    <p v-if="submitSuccess" class="text-sm text-emerald-400">
                                        Заявку відправлено. Ми скоро звʼяжемось з вами.
                                    </p>
                                </div>
                            </div>

                            <button type="submit" :disabled="isSubmitting"
                                class="mt-2 rounded-xl bg-linear-to-r from-violet-600 to-violet-500 px-6 py-4 text-base font-semibold text-white transition hover:scale-[1.01] hover:from-violet-500 hover:to-violet-400 disabled:cursor-not-allowed disabled:opacity-60">
                                {{ isSubmitting ? 'Відправляємо...' : 'Надіслати заявку' }}
                            </button>
                        </div>
                    </form>
                </div> -->
            </div>
        </div>
        <OrderContactModal v-model:open="isOrderContactOpen" />
    </section>
</template>

<style scoped>
.order-card-perspective {
    perspective: 1200px;
}

.order-card-inner {
    position: relative;
    transform-style: preserve-3d;
    transition: transform 600ms ease;
}

.order-card-inner.is-flipped {
    transform: rotateY(180deg);
}

.order-card-face {
    backface-visibility: hidden;
    min-height: 280px;
}

.order-card-back {
    position: absolute;
    inset: 0;
    transform: rotateY(180deg);
    overflow-y: auto;
}

@media (max-width: 639px) {
    .order-card-face {
        min-height: 320px;
    }

    .order-card-back {
        position: absolute;
        min-height: 560px;
    }

    .order-card-inner.is-flipped {
        min-height: 560px;
    }
}
</style>