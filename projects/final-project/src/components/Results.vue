<script setup>
  // Renders the provided artwork set from the parent component.
  defineProps({
    artworkSet: Array
  });
</script>

<template>
  <div id="results" aria-live="polite" tabindex="0">
    <div class="art-card" v-for="artwork in artworkSet" :key="artwork.id">
      <img :src="artwork.image" :alt="artwork.alt">
      <p class="caption">{{  artwork.caption  }}</p>
    </div>
  </div>
</template>