<script setup> 
  // Gets the search query and provides it to the parent component for the fetch.

  import { ref } from 'vue';

  const query = ref('');

  const emit = defineEmits(['search']);
</script>

<template>
  <div id="search-container">
    <label for="art-search">Search Artwork:</label>
    <input 
      type="text" 
      id="art-search" 
      v-model="query"
      placeholder="What kind of art would you like to see?" />

    <!--Emits the search query to App.vue-->
    <button 
      type="button" 
      id="search-btn"
      @click="emit('search', query)">Search</button>
  </div>
</template>