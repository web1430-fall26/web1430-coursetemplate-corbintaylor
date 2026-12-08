<script setup>
  // Sets up the other components and handles fetch, normalization, and pagination.
  
  import Results from './components/Results.vue';
  import Search from './components/Search.vue';
  import Preferences from './components/Preferences.vue';
  import Pagination from './components/Pagination.vue';
  import { ref, computed } from 'vue';

  const artwork = ref([]);
  const artworkSet = ref([]);
  const searchQuery = ref('');
  const loading = ref(false);
  const searchCompleted = ref(false);
  const errorMsg = ref('');
  const errorExists = ref(false);
  const page = ref(0);

  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  const totalPages = computed(() => {
    // Calculates how many total pages there are
    return Math.ceil(artwork.value.length / 6);
  });

  function handleSearch(query) {
    // Gets the user's query and stores it
    searchQuery.value = query;
    searchCompleted.value = false;
    page.value = 0;
    fetchArtwork(query);
  }

  async function fetchArtwork(query) {
    // Fetches and normalizes the artwork. Displays errors if they exist
    if (!query) return;

    errorMsg.value = '';
    errorExists.value = false;
    loading.value = true;

    try {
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
      calculateSet();
    } catch (error) {
      errorMsg.value = `An error occurred. Please check your connection and try again. 
                        Error: ${error.message}`;
      errorExists.value = true;
    } finally {
      loading.value = false; 
      searchCompleted.value = true;
    }
  }

  function normalizeArtwork(artworkData) {
    // Normalizes each artwork within the response
    return artworkData.data.map(artwork => ({
      id: artwork?.id || 'No ID available',
      image: `https://www.artic.edu/iiif/2/${artwork.image_id}/full/843,/0/default.jpg` || 'No image available',
      // Uses a specific caption format (requested by the Art Institue of Chicago)
      caption: `${artwork?.artist_display.split(' ')[0]} ${artwork?.artist_display.split(' ')[1]}. 
                ${artwork?.title}, ${artwork?.date_end}. The Art Institute of Chicago.` 
                || 'No caption available',
      alt: artwork?.thumbnail?.alt_text || 'No alternative text available'
    }));
  }

  function calculateSet() {
    // Provides a page's worth of artwork
    const firstIndex = page.value * 6;
    artworkSet.value = artwork.value.slice(firstIndex, firstIndex + 6);
  }

  function nextPage() {
    // Increments the page and provides the new set
    ++page.value;
    nextBtn.focus();
    calculateSet();
  }

  function prevPage() {
    // Decrements the page and provides the new set
    --page.value;
    prevBtn.focus();
    calculateSet();
  }
</script>

<template>
  <a href="#art-search" id="skip-link">Skip to search</a>
  <main>
    <div id="app-container">
      <Preferences />

      <h1>Artwork Query</h1>

      <Search @search="handleSearch"/>

      <div id="status-msg" aria-live="polite">
        <p v-if="artwork.length === 0 && searchCompleted && !errorExists">
          No artwork was found. Please try a different search.
        </p>
        <p id="error-msg">{{  errorMsg  }}</p>
        <p v-if="loading">Loading artwork...</p>
      </div>
      
      <Results 
        v-if="artwork.length > 0"
        :artworkSet="artworkSet" />
      <Pagination 
        v-if="artwork.length > 0 && searchCompleted"
        :page="page"
        :total-pages="totalPages"
        @page-next="nextPage"
        @page-prev="prevPage" />
    </div>
  </main>
</template>