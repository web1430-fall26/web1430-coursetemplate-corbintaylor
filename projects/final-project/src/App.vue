<script setup>
  import Results from './components/Results.vue';
  import Search from './components/Search.vue';
  import Preferences from './components/Preferences.vue';
  import Pagination from './components/Pagination.vue';
  import { ref } from 'vue';

  const artwork = ref([]);
  const searchQuery = ref('');
  const errorExists = ref(false);
  const loading = ref(false);
  const searchCompleted = ref(false);

  const errorMsg = document.getElementById('error-msg');

  function handleSearch(query) {
    // Gets the user's query and stores it
    searchQuery.value = query;
    searchCompleted.value = false;
    fetchArtwork(query);
  }

  async function fetchArtwork(query) {
    if (!query) return;

    try {
      loading.value = true;

      // Attempts to fetch the artwork
      const response = await fetch(
        `https://api.artic.edu/api/v1/artworks/search?q=${query}&limit=30&fields=id,image_id,title,artist_display,date_end,short_description,thumbnail`
      );

      // Handles some specific error codes
      if (response.status === 404){
        throw new Error(`The artwork was not found. HTTP error 404: Resource not found`);
      }

      if (response.status === 500) {
        throw new Error(
          `The server encountered an internal error. HTTP error 500: Interal server error.`
        );
      }
      
      // If the above errors are not caught, then this is the default
      if (!response.ok) {
        throw new Error(`HTTP error fetching artwork: ${response.status}`);
      }

      artwork.value = normalizeArtwork(await response.json());
      console.log(artwork[0]);
    } catch (error) {
      renderError(error.message);
      errorExists.value = true;
    } finally {
      loading.value = false; 
      searchCompleted.value = true;
    }
  }

  function normalizeArtwork(artworkData) {
    // Normalizes each artwork within the response
    return artworkData.map(artwork => ({
      id: artwork.id || 'No ID available',
      imageId: artwork.image_id || 'No image ID available',
      // Uses a specific caption format (requested by the Art Institue of Chicago)
      caption: `${artwork.artist_display.split('\n')[0]}. ${artwork.title}, ${artwork.date_end}. 
                The Art Institute of Chicago.` || 'No caption available',
      alt: artwork.thumbnail.alt_text || 'No alternative text available'
    }));
  }

  function renderError(errorText) {
    errorMsg.textContent = '';
    errorMsg.textContent = errorText;
  }
</script>

<template>
  <div id="app-container">
    <Preferences />

    <h1>Artwork Query</h1>

    <Search @search="handleSearch"/>

    <div id="status-msg">
      <p v-if="artwork.length === 0 && searchCompleted">
        No artwork was found. Please try a different search.
      </p>
      <p id="error-msg" v-if="errorExists"></p>
      <p v-if="loading">Loading artwork...</p>
    </div>
      
    <Results v-if="artwork.length > 0" />
    <Pagination />
  </div>
</template>
