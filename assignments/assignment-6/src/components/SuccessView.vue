<script setup>
  import {defineProps } from 'vue';

  defineProps({
    formData: {
        type: Object,
        required: true
    }
  });

  const emit = defineEmits(['start-over']);
</script>

<template>
  <h2>Registration Successful!</h2>

  <p>{{ formData.name }} has been registered for the {{ formData.session.toLowerCase() }} session. 
     Thank you for registering!</p>
  <button type="button" @click="emit('start-over')">Start Over</button>
</template>