<script setup>
  const props = defineProps({
    artwork: Array,
    page: Number
  });

  
</script>

<template>
  <div id="results" aria-live="polite">
    <div v-for="artwork in artwork" :key="artwork.id">
      <img :src="artwork.image" :alt="artwork.alt">
      <p>{{  artwork.caption  }}</p>
    </div>
  </div>
</template>