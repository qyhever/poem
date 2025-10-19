import { createRouter, createWebHistory } from 'vue-router'
import BasicLayout from '@/layouts/basic-layout.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: BasicLayout,
      children: [
        {
          path: '',
          component: () => import('@/views/home.vue')
        },
        {
          path: '/resource',
          component: () => import('@/views/resource.vue')
        },
        {
          path: '/role',
          component: () => import('@/views/role.vue')
        },
        {
          path: '/user',
          component: () => import('@/views/user.vue')
        }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      component: () => import('@/views/notfound.vue'),
    },
  ]
})