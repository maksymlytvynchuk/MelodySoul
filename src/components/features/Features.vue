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
    <section class="mx-auto mt-6 mb-6 max-w-475 px-4 sm:px-6">
        <div class="grid gap-4 rounded-lg border border-[#2a241d] bg-[#1a1f28]/50 p-4 sm:grid-cols-2 xl:grid-cols-4">
            <div v-for="feature in features" :key="feature.name"
                class="flex items-center gap-4 rounded-lg px-4 py-3 md:min-w-0">
                <img :src="feature.icon_path" :alt="feature.name"
                    class="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16 lg:h-17 lg:w-17">

                <div class="min-w-0">
                    <h3 class="text-base font-medium text-white sm:text-lg">
                        {{ feature.name }}
                    </h3>

                    <p class="mt-1 text-sm leading-5 text-gray-400 sm:text-base">
                        {{ feature.description }}
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>