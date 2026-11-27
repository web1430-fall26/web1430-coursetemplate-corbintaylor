<script setup>
  import { defineProps } from 'vue';

  defineProps({
    formData: {
        type: Object,
        required: true
    }
  });

  console.log(formData);
</script>

<template>
  <button type="button" @click="emit('back')">Back</button>
</template>