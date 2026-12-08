<script setup>
  // Shows the current page and communicates page updates.
  defineProps({
    page: Number,
    totalPages: Number
  });

  const emits = defineEmits(['page-next', 'page-prev']);
</script>

<template>
    <div id="page-control" aria-live="polite">
      <p>Page {{  page + 1  }} of {{  totalPages  }}</p>
      <button 
        type="button" 
        id="prev-btn"
        v-if="page > 0"
        @click="emits('page-prev')">Previous page</button>
      <button 
        type="button" 
        id="next-btn"
        v-if="page < totalPages - 1"
        @click="emits('page-next')">Next page</button>
    </div>
</template>