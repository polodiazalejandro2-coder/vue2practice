<template>
  <div class="bloque" draggable="true" @dragstart="alAgarrar">
    <button @click="incrementar()" class="button">He sido pulsado {{ count }} veces</button>
  </div>
  <h2 class="draggable" draggable="true" @dragstart="$emit('drag-start',items.id)">Copa Piston</h2>
  <h2 class="draggable" draggable="true" @dragstart="$emit('drag-start',items.id)">Monaco</h2>
  <h2 class="draggable" draggable="true" @dragstart="$emit('drag-start',items.id)">Pasola</h2>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  zoneId: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    default: '',
  },
  items: {
    type: Array,
    required: true,
  },
})

defineEmits(['drag-start', 'drag-over', 'drop'])

const count = ref(0)

function incrementar() {
  count.value++
}

function alAgarrar() {
  console.log('Has cogido el bloque')
}
</script>

<style scoped>

.draggable {
  width: 120px;
  padding: 20px;
  background: royalblue;
  color: white;
  text-align: center;
  border-radius: 8px;
  cursor: grab;
}

</style>
