<script setup>
  // Shows the current page and communicates page updates.

  import { nextTick, ref } from 'vue';

  defineProps({
    page: Number,
    totalPages: Number
  });

  const prevBtn = ref(null);
  const nextBtn = ref(null);

  const emits = defineEmits(['page-next', 'page-prev']);

  function handlePrev() {
    // Emits a previous page event and safely puts focus on the clicked button if it exists.
    emits('page-prev');
    nextTick(() => (prevBtn.value ?? nextBtn.value)?.focus());
  }

  function handleNext() {
    // Emits a next page event and safely puts focus on the clicked button if it exists.
    emits('page-next');
    nextTick(() => (nextBtn.value ?? prevBtn.value)?.focus());
  }
</script>

<template>
    <div id="page-control" aria-live="polite">
      <p>Page {{  page + 1  }} of {{  totalPages  }}</p>
      <button 
        type="button"
        ref="prevBtn" 
        id="prev-btn"
        v-if="page > 0"
        @click="handlePrev">Previous page</button>
      <button 
        type="button"
        ref="nextBtn" 
        id="next-btn"
        v-if="page < totalPages - 1"
        @click="handleNext">Next page</button>
    </div>
</template>