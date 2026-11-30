<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="top">
    <NavBar />
  </div>
  <main class="body">
    <RouterView />
  </main>
</template>
<style scoped>
.top {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
}
.body {
  margin-top: 60px;
}
</style>
