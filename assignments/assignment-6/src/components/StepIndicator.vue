<script setup>
defineProps({
    step: Number
});
</script>

<template>
    <div class="step-indicator">
        <p>Step {{ step + 1 }} of 4</p>
    </div>
</template>