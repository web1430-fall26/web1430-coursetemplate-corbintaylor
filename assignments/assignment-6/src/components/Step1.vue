<script setup>
  import { ref } from 'vue';
  const name = ref('');
  const email = ref('');
  const age = ref(0);

  // Defines the 'next' emit event
  const emit = defineEmits(['next']);
</script>

<template>
  <label for="name">Name:</label>
  <input id="name" v-model="name" />

  <label for="email">Email:</label>
  <input id="email" v-model="email" />

  <label for="age">Age:</label>
  <input id="age" v-model="age" />

  <button type="button" @click="emit('next', { name: name, email: email, age: age })">Next</button>
</template>