<script setup>
  import { ref, nextTick } from 'vue';

  const prop = defineProps({
    storedMeal: String
  });

  const meal = ref(prop?.storedMeal ?? '');
  const mealValid = ref(true);

  const emit = defineEmits(['next', 'back']);

  async function handleLoadFocus() {
    await nextTick();
    document.getElementById('meal').focus();
  } 

  handleLoadFocus();

  function handleNext() {
    if (validateMeal()) {
      emit('next', meal.value);
    }
  }

  function validateMeal() {
    // Checks if a meal has been selected
    const mealError = document.getElementById('meal-error');
    const mealInput = document.getElementById('meal');

    if (meal.value === '') {
      mealValid.value = false;
      mealError.textContent = 'Please select a meal.';
      mealError.hidden = false;
      mealInput.focus();
      return false;
    } else {
      mealValid.value = true;
      mealError.textContent = '';
      mealError.hidden = true;
      return true;
    }
  }
</script>

<template>
  <label for="meal">Meal:</label>
  <select 
    id="meal" 
    v-model="meal"
    aria-describedby="meal-error"
    :aria-invalid="mealValid ? 'false' : 'true'">
    <option value="Vegetarian">Vegetarian</option>
    <option value="Steak">Steak</option>
    <option value="Turkey">Turkey</option>"
  </select>
  <p id="meal-error" hidden></p>

  <button type="button" @click="emit('back')">Back</button>
  <button type="button" @click="handleNext">Next</button>
</template>