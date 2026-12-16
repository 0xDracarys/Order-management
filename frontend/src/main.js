import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { createStore } from 'vuex'
import App from './App.vue'
import Admin from './admin/Admin.vue'
import Dashboard from './admin/Dashboard.vue'

const store = createStore({
  state: () => ({ admin: sessionStorage.getItem('admin') || '', allFoods: [] }),
  mutations: {
    setAdmin(state, value) {
      state.admin = value
      if (value) sessionStorage.setItem('admin', value)
      else sessionStorage.removeItem('admin')
    },
  },
})

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Admin },
    { path: '/admin/dashboard', component: Dashboard },
  ],
})

createApp(App).use(store).use(router).mount('#app')
