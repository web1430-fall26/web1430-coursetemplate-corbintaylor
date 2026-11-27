<script setup>
  import { ref } from 'vue';

  const meal = ref('');

  const emit = defineEmits(['next', 'back']);
</script>

<template>
  <label for="meal">Meal:</label>
  <select id="meal" v-model="meal">
    <option value="vegetarian">Vegetarian</option>
    <option value="steak">Steak</option>
    <option value="turkey">Turkey</option>"
  </select>

  <button type="button" @click="emit('back')">Back</button>
  <button type="button" @click="emit('next', meal)">Next</button>
</template>