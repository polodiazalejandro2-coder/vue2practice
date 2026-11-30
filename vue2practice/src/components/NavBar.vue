<template>
  <header class="navbar">
    <RouterLink to="/" class="navsection">Inicio</RouterLink>
    <RouterLink to="/game" class="navsection">Juego</RouterLink>
    <RouterLink to="/finals" class="navsection">Finales</RouterLink>
  </header>
</template>
<script setup>
import { RouterLink } from 'vue-router'
</script>
<style scoped>
.navbar{
    display: flex;
    justify-content: space-around;
    background-color: #f0f0f0;
    padding: 10px;
}
</style>

