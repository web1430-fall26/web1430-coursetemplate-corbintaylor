<script setup>
defineProps({
    step: Number,
    totalSteps: Number
});
</script>

<template>
    <div 
      class="step-indicator" 
      aria-label="Form progress"
      aria-live="polite">
        <p>Step {{ step + 1 }} of {{  totalSteps  }}</p>
    </div>
</template>