<template>
  <div class="layout h-full flex flex-col">
    <layout-header></layout-header>
    <div class="flex-1 flex">
      <layout-sidebar></layout-sidebar>
      <layout-main></layout-main>
    </div>
    <layout-footer></layout-footer>
  </div>
</template>

<script setup lang="ts">
import LayoutHeader from "./components/Header/index.vue"
import { LayoutMain, LayoutSidebar, LayoutFooter } from "./components"
</script>

<style scoped></style>
