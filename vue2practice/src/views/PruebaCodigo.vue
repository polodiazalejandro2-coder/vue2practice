<template>
  <h1>Mi primera prueba</h1>
  <BotonPocho />
  <div class="bloque" draggable="true" @dragstart="alAgarrar">Arrástrame</div>
  <div></div>
  <div class="drop-zone">
    <p class="history">
      Rayo McQueen estaba listo en la línea de salida con los motores rugiendo a máxima potencia,
      pero sabía que esta carrera exigía algo fuera de lo común, así que decidió activar
      [________________]
    </p>
    <p>justo antes de tomar la curva más cerrada de [________________];</p>
    <p>
      el público enloqueció al ver cómo dejaba atrás a todos sus rivales y cruzaba la meta en primer
      lugar para finalmente levantar el trofeo de [________________].
    </p>
  </div>
</template>
<script setup>
import BotonPocho from '@/components/BotonPocho.vue'
</script>
<style scoped></style>
