<script setup>
  import { ref } from 'vue';

  const session = ref('');

  const emit = defineEmits(['next', 'back']);
</script>

<template>
  <label for="session">Session:</label>
  <select id="session" v-model="session">
    <option value="morning">Morning</option>
    <option value="afternoon">Afternoon</option>
    <option value="evening">Evening</option>
  </select>

  <button type="button" @click="emit('back')">Back</button>
  <button type="button" @click="emit('next', session)">Next</button>
</template>