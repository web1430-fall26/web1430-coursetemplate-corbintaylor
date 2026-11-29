<script setup>
  import { defineProps, nextTick } from 'vue';

  defineProps({
    formData: {
      type: Object,
      required: true
    }
  });

  const emit = defineEmits(['submit', 'back']);

  async function handleLoadFocus() {
    await nextTick();
    document.getElementById('summary-info').focus();
  } 

  handleLoadFocus();

</script>

<template>
  <h2>Review Before Submission</h2>
  
  <dl id="summary-info" tabindex="-1">
    <dt>Name:</dt>
    <dd>{{  formData.name  }}</dd>

    <dt>Email:</dt>
    <dd>{{  formData.email  }}</dd>

    <dt>Age:</dt>
    <dd>{{  formData.age  }}</dd>

    <dt>Session:</dt>
    <dd>{{  formData.session  }}</dd>

    <dt>Meal:</dt>
    <dd>{{  formData.meal  }}</dd>
  </dl>
  <button type="button" @click="emit('submit')">Confirm Registration</button>
  <button type="button" @click="emit('back')">Back</button>
</template>

<style scoped>
  #summary-info:focus {
    outline: 2px solid #ff720e;
  }
</style>