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
<style>
:root {
  color-scheme: dark;
  font-family: system-ui, sans-serif;
  color: #f0f3fa;
  background: #10131d;
  --surface: #1a2030;
  --border: #343e56;
  --muted: #b7c1d5;
  --accent: #c1caff;
  --accent-surface: #303b69;
}

body {
  margin: 0;
  min-height: 100vh;
  background: radial-gradient(ellipse at top, #252d48, transparent 38rem);
}

.top {
  position: sticky;
  top: 0;
  z-index: 10;
  background: #151927;
  border-bottom: 1px solid var(--border);
}

.top .navbar {
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 0.5rem;
  max-width: 56rem;
  margin-inline: auto;
  padding: 0.75rem 1rem;
  background: transparent;
}

.navsection,
main .botonesplus a {
  display: inline-block;
  padding: 0.65rem 1rem;
  border-radius: 0.65rem;
  color: var(--muted);
  font-weight: 650;
  text-decoration: none;
}

.navsection:hover,
.navsection.router-link-exact-active {
  background: var(--accent-surface);
  color: #fff;
}

a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

main.body {
  max-width: 56rem;
  margin-inline: auto;
  padding: clamp(2rem, 7vw, 5rem) 1rem;
}

main h1 {
  margin: 0 0 1.25rem;
  font-size: clamp(2rem, 5vw, 3.5rem);
  line-height: 1.1;
}

main .landing,
main .drop-zone {
  padding: clamp(1.25rem, 4vw, 2.5rem);
  border: 1px solid var(--border);
  border-radius: 1rem;
  background: var(--surface);
}

main p {
  color: var(--muted);
  line-height: 1.75;
}

main .landing p,
main .drop-zone p:last-child {
  margin-bottom: 0;
}

main .drop-zone p:first-child {
  margin-top: 0;
}

main .botonesplus {
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

main .botonesplus a {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--accent);
}

main .botonesplus a:first-child {
  background: var(--accent);
  color: #151927;
}

main .botonesplus a:hover {
  border-color: var(--accent);
  filter: brightness(1.12);
}

main .draggable {
  display: inline-block;
  width: auto;
  margin: 0 0.5rem 1rem 0;
  padding: 0.55rem 0.85rem;
  border: 1px solid #56659c;
  background: var(--accent-surface);
  color: #f4f5ff;
  font-size: 1rem;
  user-select: none;
}

main .draggable:hover,
main .draggable:active {
  border-color: var(--accent);
}

main .draggable:active {
  cursor: grabbing;
}

main .hueco {
  min-width: 5.5rem;
  min-height: 1.25em;
  border: 1px dashed #8290ca;
  border-radius: 0.4rem;
  background: #252e4a;
  color: var(--accent);
  vertical-align: middle;
  font-weight: 650;
}
</style>
