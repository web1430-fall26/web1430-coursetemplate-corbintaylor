<script setup>
  import { nextTick } from 'vue';

  defineProps({
    formData: {
        type: Object,
        required: true
    }
  });

  const emit = defineEmits(['start-over']);

  async function handleLoadFocus() {
    await nextTick();
    document.getElementById('success-header').focus();
  } 

  handleLoadFocus();
</script>

<template>
  <h2 id="success-header" tabindex="-1">Registration Successful!</h2>

  <p>{{ formData.name }} has been registered for the {{ formData.session.toLowerCase() }} session. 
     Thank you for registering!</p>
  <button type="button" @click="emit('start-over')">Start Over</button>
</template>