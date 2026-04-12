// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import MainChat from '../views/MainChat.vue'
import Dialogs from '../views/Dialogs.vue'
import Settings from '../views/Settings.vue'

const routes = [
  { path: '/', redirect: '/dialogs' },
  { path: '/dialogs', name: 'Dialogs', component: Dialogs },
  { path: '/chat/:id', name: 'MainChat', component: MainChat, props: true },
  { path: '/settings', name: 'Settings', component: Settings }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router