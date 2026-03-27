import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL), //(import.meta.env.BASE_URL)
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import('../views/Home.vue'),
    },
    {
      path: "/login",
      name: "login",
      component: () => import('../views/Login.vue')
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/About.vue')
    },
    {
      path: "/ayarlar",
      name: "ayarlar",
      component: () => import('../views/Settings.vue')
    },
    {
      path: "/grafik",
      name: "grafik",
      component: () => import('../views/Grafik1.vue')
    },
    {
      path: "/cihazlar",
      name: "cihazlar",
      components: () => import('../views/Devices.vue')
    },
    {
      path: "/kayitlar",
      name: "kayitlar",
      component: () => import('../views/Recordings.vue')
    },
    {
      path: "/sensor",
      name: "sensor",
      //component: Temperature,
      component: () => import('../views/SensorData.vue')
    },
  ]
})

export default router
