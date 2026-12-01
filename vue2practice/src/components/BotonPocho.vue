<template>
  <h2
    class="draggable"
    draggable="true"
    @dragstart="$emit('drag-start', 'Copa Pistón')"
    @dragend="$emit('drag-end')"
  >
    Copa Pistón
  </h2>

  <h2
    class="draggable"
    draggable="true"
    @dragstart="$emit('drag-start', 'Mónaco')"
    @dragend="$emit('drag-end')"
  >
    Mónaco
  </h2>

  <h2
    class="draggable"
    draggable="true"
    @dragstart="$emit('drag-start', 'Pasola')"
    @dragend="$emit('drag-end')"
  >
    Pasola
  </h2>
</template>

<script setup>
defineEmits(['drag-start', 'drag-end'])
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