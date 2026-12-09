<script setup>
  // Renders the provided artwork set from the parent component.
  defineProps({
    artworkSet: Array
  });
</script>

<template>
  <div id="results" aria-live="polite">
    <div class="art-card" tabindex="0" v-for="artwork in artworkSet" :key="artwork.id">
      <img :src="artwork?.image ?? ''" :alt="artwork.alt">
      <p class="caption">{{  artwork.caption  }}</p>
    </div>
  </div>
</template>