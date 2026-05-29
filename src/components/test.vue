<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const menuItems = [
  { name: 'Як це працює', href: '#how-it-works' },
  { name: 'Жанри', href: '#genres' },
  { name: 'Для яких подій', href: '#events' },
  { name: 'Відгуки', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Про нас', href: '#about' },
]

const features = [
  { text: '100% оригінальна музика' },
  { text: 'Професійні артисти' },
  { text: 'Конфіденційно та безпечно' },
  { text: 'Швидко та якісно' },
]

const scrollToSection = (href) => {
  isMenuOpen.value = false
  const section = document.querySelector(href)
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <div >
    <!-- Header -->
    

    <!-- Hero -->

  </div>
</template>