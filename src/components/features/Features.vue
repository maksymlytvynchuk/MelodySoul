<script setup>
import featureConfidentialityIcon from '@/assets/images/features/features_confidentiality.png'
import featureQualityIcon from '@/assets/images/features/features_quality.png'
import featureTermIcon from '@/assets/images/features/features_term.png'
import featureUnlimitedEditsIcon from '@/assets/images/features/features_unlimited_edits.png'

const features = [
    { name: 'Конфіденційність', description: 'Ваша історія та деталі залишаються тільки між нами', icon_path: featureConfidentialityIcon },
    { name: 'Професійна якість', description: 'Працюємо з досвідченими музикантами та продюсерами', icon_path: featureQualityIcon },
    { name: 'Швидке виконання', description: 'Від 2 днів залежно від складності пісні', icon_path: featureTermIcon },
    { name: 'Необмежені правки', description: 'Працюємо над піснею, поки ви не будете на 100% задоволені', icon_path: featureUnlimitedEditsIcon },
]
</script>

<template>
    <section class="mx-auto mb-6 mt-6 max-w-350 px-4 sm:px-6">
        <div class="grid gap-3 rounded-lg border border-white/10 bg-[#1a1f28]/50 p-4 sm:grid-cols-2 xl:grid-cols-4">
            <div v-for="feature in features" :key="feature.name"
                class="flex min-w-0 items-center gap-3 rounded-lg px-3 py-3">
                <img :src="feature.icon_path" :alt="feature.name"
                    class="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14">

                <div class="min-w-0">
                    <h3 class="text-base font-medium leading-snug text-white">
                        {{ feature.name }}
                    </h3>

                    <p class="mt-1 text-sm leading-5 text-gray-400">
                        {{ feature.description }}
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>