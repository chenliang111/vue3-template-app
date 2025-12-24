<script setup lang="ts">
import { useUserStore } from "@/store"
import router from "@/router"

const { setUserName } = useUserStore()

const handleLogin = () => {
  setUserName("CL")
  router.replace("/")
}
</script>

<template>
  <div>
    登录页
    <a-button @click="handleLogin">登录</a-button>
  </div>
</template>

<style scoped></style>

<route lang="yaml">
meta:
  layout: without
  name: without
</route>
