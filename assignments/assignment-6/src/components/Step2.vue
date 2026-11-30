<script setup>
  import { ref, nextTick } from 'vue';

  const prop = defineProps({
    storedSession: String
  })

  const session = ref(prop?.storedSession ??'');
  const sessionValid = ref(true);

  const emit = defineEmits(['next', 'back']);

  async function handleLoadFocus() {
    await nextTick();
    document.getElementById('session').focus();
  } 

  handleLoadFocus();

  function handleNext() {
    if (validateSession()) {
      emit('next', session.value);
    }
  }

  function validateSession() {
    // Checks if the user has selected a session
    const sessionError = document.getElementById('session-error');
    const sessionInput = document.getElementById('session');

    if (session.value === '') {
      sessionValid.value = false;
      sessionError.textContent = 'Please select a session.';
      sessionError.hidden = false;
      sessionInput.focus();
      return false;
    } else {
      sessionValid.value = true;
      sessionError.textContent = '';
      sessionError.hidden = true;
      return true;
    }
  }
</script>

<template>
  <label for="session">Session:</label>
  <select 
    id="session" 
    v-model="session"
    aria-describedby="session-error"
    :aria-invalid="sessionValid ? 'false' : 'true'">
    <option value="Morning">Morning</option>
    <option value="Afternoon">Afternoon</option>
    <option value="Evening">Evening</option>
  </select>
  <p id="session-error" hidden></p>

  <button type="button" @click="emit('back')">Back</button>
  <button type="button" @click="handleNext">Next</button>
</template>