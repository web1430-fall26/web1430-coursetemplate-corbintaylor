<script setup>
  import { ref, computed, nextTick } from 'vue';

  // Must be declared as a constant to use for initialization
  const props = defineProps({
    // Not required, so it can be null
    formData: Object
  });

  // The ?. represents optional chaining. Returns undefined if a property does not exist
  const name = ref(props.formData?.name ?? '');
  const email = ref(props.formData?.email ?? '');
  const age = ref(props.formData?.age ?? 0);
  const nameValid = ref(true);
  const emailValid = ref(true);
  const ageValid = ref(true);

  // Defines the 'next' emit event
  const emit = defineEmits(['next']);

  async function handleLoadFocus() {
    // When the DOM loads, the first input field is focused
    await nextTick();
    document.getElementById('name').focus();
  } 

  handleLoadFocus();

  function handleNext() {
    // Wrapper function to handle both the validation and emit event
    if (validateFields()) {
      emit('next', { 
        name: name.value, 
        email: email.value, 
        age: age.value 
      });
    }
  }

  function validateFields() {
    // DOM elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const ageError = document.getElementById('age-error');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const ageInput = document.getElementById('age');

    // Each if-else checks each field and renders an error message if it is invalid
    if (name.value.trim() === '') {
      nameValid.value = false;
      nameError.textContent = 'The name cannot be empty. Please enter a name.';
      nameError.hidden = false;
    } else {
      nameValid.value = true;
      nameError.textContent = '';
      nameError.hidden = true;
    }

    if (!email.value.includes('@') || !email.value.includes('.')) {
      emailValid.value = false;
      emailError.textContent = 'Please enter a valid email address (must include "@" and ".").';
      emailError.hidden = false;
    } else {
      emailValid.value = true;
      emailError.textContent = '';
      emailError.hidden = true;
    }

    if (!Number.isInteger(age.value) || age.value <= 0) {
      ageValid.value = false;
      ageError.textContent = 'Please enter a valid age (must be a positive whole number).';
      ageError.hidden = false;
    } else {
      ageValid.value = true;
      ageError.textContent = '';
      ageError.hidden = true;
    }

    // Puts the focus on the first invalid field and handles the return values
    if (!nameValid.value) {
      nameInput.focus();
      return false;
    } else if (!emailValid.value) {
      emailInput.focus();
      return false;
    } else if (!ageValid.value) {
      ageInput.focus();
      return false;
    }
    return true;
  }

  const numInvalid = computed(() => {
      // Counts the invalid fields
      let invalidCount = 0;

      if (!nameValid.value) ++invalidCount;
      if (!emailValid.value) ++invalidCount;
      if (!ageValid.value) ++invalidCount;
      return invalidCount;
  });
</script>

<template>
  <label for="name">Name:</label>
  <input 
    id="name" 
    v-model="name" 
    aria-describedby="name-error" 
    :aria-invalid="nameValid ? 'false' : 'true'" />
  <p id="name-error" hidden></p>

  <label for="email">Email:</label>
  <input 
    id="email" 
    v-model="email" 
    aria-describedby="email-error" 
    :aria-invalid="emailValid ? 'false' : 'true'"/>
  <p id="email-error" hidden></p>

  <label for="age">Age:</label>
  <input 
    id="age" 
    v-model.number="age" 
    aria-describedby="age-error" 
    :aria-invalid="ageValid ? 'false' : 'true'"/>
  <p id="age-error" hidden></p>
  
  <p v-if="numInvalid > 0">There is/are {{  numInvalid  }} invalid field(s).</p>

  <button type="button" @click="handleNext">Next</button>
</template>