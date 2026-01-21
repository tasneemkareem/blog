import { createRouter, createWebHistory } from 'vue-router'
import loginview from '@/Views/LoginView.vue'
import ResisterView from '@/Views/ResisterView.vue'
import HomeView from '@/Views/HomeView.vue'
import { auth } from '@/firebase/config'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      name:'login',
      path:'/login',
      component:loginview,
      meta:{
        requireAuth:false
      }
    },
    {
      name:'resister',
      path:'/resister',
      component: ResisterView,
      meta: {
        requireAuth: false
      }
    },

    {
      name:'home',
      path:'/home',
      component: HomeView,
      meta: {
        requireAuth: true
      }
  },
  ],
})
router.beforeEach((to, from, next) => {
  const user = auth.currentUser;
  if (to.meta.requireAuth && !user) {
    next('/login');
  } else {
    next();
  }
});

export default router
