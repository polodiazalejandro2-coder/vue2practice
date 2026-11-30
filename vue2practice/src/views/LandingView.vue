<template>
    <div class="landing">
    <h1>Vista de inicio</h1>
    <p>Mueve los objetos para cambiar cosas de la historia :v</p>
    </div>
    <div class="botonesplus">
        <RouterLink to="/game">Empezar a jugar</RouterLink>
        <RouterLink to="/finals">Explorar finales</RouterLink>
    </div>
</template>
<script setup>
import { RouterLink } from 'vue-router'
</script>
<style scoped>
.botonesplus{
    display: flex;
    justify-content: space-around;
}
</style>
