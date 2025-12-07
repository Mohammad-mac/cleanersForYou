<template>
  <main>
    <h1>Cleaners For You</h1>
    <HelloWorld msg="Welcome to Vue 3 + Composition API" />
    <v-btn
      color="primary"
      class="ma-2"
      type="button"
      :style="buttonStyle"
      :aria-pressed="isMoved.toString()"
      @click="handleClick"
    >
      Vuetify Button
    </v-btn>
  </main>
</template>

<script setup lang="ts">
// Using script setup (Composition API)
import { ref, computed } from 'vue'
import HelloWorld from './components/HelloWorld.vue'

// local state that controls whether the button is shifted to the right
const isMoved = ref(false)

// computed style object applied directly to the button
const buttonStyle = computed(() => ({
  transform: isMoved.value ? 'translateX(200px)' : 'translateX(0)',
  transition: 'transform 300ms ease'
}))

/**
 * Toggle the button position between left and right.
 * This function flips `isMoved` so the computed style applies a transform.
 */
function handleClick(): void {
  isMoved.value = !isMoved.value
}
</script>

<style scoped>
main {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
  padding: 2rem;
}
</style>
