<script setup>
import Navbar from '@/components/layout/Navbar2.vue'
import HeroSection from '@/components/hero/HeroSection2.vue'
import Occasions from '@/components/occasions/Occasions2.vue'
import Features from '@/components/features/Features.vue'
import HowItWork from '@/components/how_it_work/HowItWork.vue'
import Reviews from '@/components/reviews/Reviews.vue'
import OrderCard from '@/components/order_card/OrderCard2.vue'
import Footer from '@/components/footer/Footer.vue'
</script>

<template>
  <div class="overflow-x-hidden bg-[#07080b] text-white">
    <Navbar />
    <HeroSection />
  </div>
  <div class="overflow-x-hidden bg-[#0b0e12] text-white" :style="{
    background: `
            linear-gradient(
                to right,
                #0b0e12 0%,
                rgba(11,14,18,0.0) 5%,
                #0b0e12 50%,
                #0b0e12 100%
            ),
            linear-gradient(
                to bottom,
                #0b0e12 0%,
                #382b1d 40%,
                #382b1d 60%,
                #0b0e12 85%,
                #0b0e12 100%
            )
            `
  }">
    <Occasions />
    <Features />
    <HowItWork />
    <Reviews />
    <OrderCard />
    <Footer />
  </div>
</template>