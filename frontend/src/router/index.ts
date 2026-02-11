import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import HomePage from '../components/HomePage.vue'
import CleanerForm from '../components/CleanerForm.vue'

const routes: Array<RouteRecordRaw> = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/signup', name: 'Signup', component: CleanerForm }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
