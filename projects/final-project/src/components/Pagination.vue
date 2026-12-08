<script setup>
  // Shows the current page and communicates page updates.
  defineProps({
    page: Number,
    totalPages: Number
  });

  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  const emits = defineEmits(['page-next', 'page-prev']);

  function handlePrev() {
    emits('page-prev');
    prevBtn.focus();
  }

  function handleNext() {
    emits('page-next');
    nextBtn.focus();
  }
</script>

<template>
    <div id="page-control" aria-live="polite">
      <p>Page {{  page + 1  }} of {{  totalPages  }}</p>
      <button 
        type="button" 
        id="prev-btn"
        v-if="page > 0"
        @click="handlePrev">Previous page</button>
      <button 
        type="button" 
        id="next-btn"
        v-if="page < totalPages - 1"
        @click="handleNext">Next page</button>
    </div>
</template>