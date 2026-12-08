<script setup>
  // Handles the theme selection and saving to localStorage.

  import { ref, onMounted } from 'vue';

  const STORAGE_KEY = 'theme_pref';
  const DEFAULT = 'light';

  const theme = ref('');

  const storageWarning = document.getElementById('storage-warning');

  onMounted(() => {
    // Loads the saved theme if it exists
    theme.value = loadTheme();
    applyTheme(theme.value);
    syncRadioButtons(theme.value);
  });

  function loadTheme() {
    // Loads the theme from localStorage
    const theme = localStorage.getItem(STORAGE_KEY);
    if (!theme) return DEFAULT;
    try {
        return JSON.parse(theme).theme;
    } catch {
        return DEFAULT;
    }
  }

  function saveTheme(theme) {
    // Saves the theme to localStorage
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: theme }));
        storageWarning.hidden = true;
    } catch (error) {
        if (error.name === 'QuotaExceededError') {
            console.warn('localStorage is full. The theme will not be saved.');
            storageWarning.hidden = false;
        }
    }
  }

  function applyTheme(theme) {
    // Removes the theme class and adds it back
    if (!theme) return;

    document.body.className = document.body.className
        .split(' ')
        .filter(cls => !cls.startsWith('theme-'))
        .join(' ');
      
    document.body.classList.add(`theme-${theme}`);
  }

  function syncRadioButtons(theme) {
    // Syncs the theme based on changes
    if (!theme) {
        theme = DEFAULT;
    }

    document.querySelector(`[name="theme"][value="${theme}"]`).checked = true;
  }

  function handlePreferences() {
    // Updates the theme if it is changed
    saveTheme(theme.value);
    applyTheme(theme.value);
  }
</script>

<template>
  <div id="preferences">
    <fieldset>
      <legend>Theme</legend>
      <label>
        <input 
          v-model="theme" 
          type="radio" 
          name="theme" 
          value="light"
          @change="handlePreferences"> 
           Light
      </label>
      <label>
        <input 
          v-model="theme" 
          type="radio" 
          name="theme" 
          value="dark"
          @change="handlePreferences"> 
           Dark
      </label>
    </fieldset>
    <p id="storage-warning" hidden>
      The theme will not be saved because the local storage is full. 
      Your current theme will reset on page reload.
    </p>
  </div>
</template>