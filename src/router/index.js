import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import GenresView from '@/views/GenresView.vue'
import OccasionsView from '@/views/OccasionsView.vue'
import HowItWorkView from '@/views/HowItWorkView.vue'
import FaqView from '@/views/FAQView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/how-it-works', name: 'how-it-works', component: HowItWorkView },
  { path: '/genres', name: 'genres', component: GenresView },
  { path: '/occasions', name: 'occasions', component: OccasionsView },
  // { path: '/reviews', name: 'reviews', component: () => import('@/views/ReviewsView.vue') },
  { path: '/faq', name: 'faq', component: FaqView },
  { path: '/about', name: 'about', component: AboutView },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition

    if (to.hash) {
      return {
        el: to.hash,
        top: 90,
        behavior: 'smooth',
      }
    }

    return { top: 0 }
  },
})