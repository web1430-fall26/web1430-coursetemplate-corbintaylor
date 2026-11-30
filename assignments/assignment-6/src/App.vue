<script setup>
  import { ref, reactive } from 'vue';
  import StepIndicator from './components/StepIndicator.vue';
  import Step1 from './components/Step1.vue';
  import Step2 from './components/Step2.vue';
  import Step3 from './components/Step3.vue';
  import ReviewStep from './components/ReviewStep.vue';
  import SuccessView from './components/SuccessView.vue';

  const currentStep = ref(0);
  const totalSteps = 4;
  const submitted = ref(false);
  const formData = reactive({
    name: '',
    email: '',
    age: 0,
    session: '',
    meal: ''
  });

  function handleStep1Next(userData) {
    // Updates formData from Step1
    formData.name = userData.name;
    formData.email = userData.email;
    formData.age = userData.age;
    ++currentStep.value;
  }

  function handleStep2Next(session) {
    // Adds the session to formData and moves to the next step
    formData.session = session;
    ++currentStep.value;
  }

  function handleStep3Next(meal) {
    // Adds the meal to formdata and movees to the next step
    formData.meal = meal;
    ++currentStep.value;
  }

  function handleBack() {
    // Moves to the previous step. Controlled by the back button
    --currentStep.value;
  }

  function handleSubmit() {
    // Completes the form and increments the current step
    submitted.value = true;
    ++currentStep.value;
  }

  function handleStartOver() {
    // Restarts the form and resets the values
    currentStep.value = 0;
    formData.name = '';
    formData.email = '';
    formData.age = 0;
    formData.session = '';
    formData.meal = '';
    submitted.value = false;
  }

</script>

<template>
  <div class="form-container">
    <h1>Event Registration</h1>

    <StepIndicator 
      v-if="!submitted"
      :step="currentStep"
      :total-steps="totalSteps" />
    <Step1 
      v-if="currentStep === 0" 
      :form-data="formData"
      @next="handleStep1Next" />
    <Step2 
      v-else-if="currentStep === 1"
      :stored-session="formData.session" 
      @next="handleStep2Next" 
      @back="handleBack"/>
    <Step3 
      v-else-if="currentStep === 2"
      :stored-meal="formData.meal" 
      @next="handleStep3Next" 
      @back="handleBack" />
    <ReviewStep 
      v-else-if="currentStep === 3" 
      :form-data="formData"
      @submit="handleSubmit"
      @back="handleBack" />
    <SuccessView 
      v-else-if="submitted" 
      :form-data="formData"
      @start-over="handleStartOver" />
  </div>
</template>
