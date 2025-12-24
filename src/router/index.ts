import { createRouter, createWebHistory } from "vue-router"
import routes from "~pages"
import { setupLayouts } from "virtual:generated-layouts"
import { useUserStore } from "@/store"

const router = createRouter({
  history: createWebHistory("/"),
  routes: setupLayouts(routes),
})

router.beforeEach((to, from, next) => {
  const { userName } = storeToRefs(useUserStore())
  if (userName.value) {
    // 已登录
    if (to.path === "/login") {
      next("/")
      return
    }
  } else {
    // 未登录
    if (to.path !== "/login") {
      next("/login")
      return
    }
  }
  next()
})

router.afterEach(() => {})

export default router
