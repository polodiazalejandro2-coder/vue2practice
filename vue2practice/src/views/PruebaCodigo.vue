<template>
  <h1>Mi primera prueba</h1>

  <BotonPocho @drag-start="alAgarrar" @drag-end="alTerminar" />

  <div class="drop-zone">
    <p class="history">
      Rayo McQueen estaba listo en la línea de salida con los motores rugiendo
      a máxima potencia, pero sabía que esta carrera exigía algo fuera de lo
      común, así que decidió activar la
      <span class="hueco" @dragover.prevent @drop.prevent="alSoltar(0, 'Pasola')">
        {{ respuestas[0] || '' }}
      </span>
    </p>

    <p>
      justo antes de tomar la curva más cerrada de
      <span class="hueco" @dragover.prevent @drop.prevent="alSoltar(1, 'Mónaco')">
        {{ respuestas[1] || '' }}
      </span>.
    </p>

    <p>
      El público enloqueció al ver cómo dejaba atrás a todos sus rivales y
      cruzaba la meta en primer lugar para finalmente levantar el trofeo de la
      <span class="hueco" @dragover.prevent @drop.prevent="alSoltar(2, 'Copa Pistón')">
        {{ respuestas[2] || '' }}
      </span>.
    </p>
  </div>

  <p>{{ mensaje }}</p>
</template>

<script setup>
import { ref } from 'vue'
import BotonPocho from '@/components/BotonPocho.vue'

const respuestas = ref(['', '', ''])
const mensaje = ref('')
let fichaArrastrada = ''

function alAgarrar(texto) {
  fichaArrastrada = texto
  mensaje.value = ''
}

function alTerminar() {
  fichaArrastrada = ''
}

function alSoltar(indice, textoCorrecto) {
  if (!fichaArrastrada) return

  if (fichaArrastrada === textoCorrecto) {
    respuestas.value[indice] = fichaArrastrada
    mensaje.value = '¡Correcto!'
  } else {
    mensaje.value = 'Prueba en otro hueco.'
  }
}
</script>

<style scoped>
.hueco {
  display: inline-block;
  min-width: 90px;
  padding: 2px 6px;
  border-bottom: 2px dashed royalblue;
  text-align: center;
}
</style>