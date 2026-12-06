<script setup>
  defineProps({
    artworkSet: Array
  });
</script>

<template>
  <div id="results" aria-live="polite">
    <div v-for="artwork in artworkSet" :key="artwork.id">
      <img :src="artwork.image" :alt="artwork.alt">
      <p>{{  artwork.caption  }}</p>
    </div>
  </div>
</template>