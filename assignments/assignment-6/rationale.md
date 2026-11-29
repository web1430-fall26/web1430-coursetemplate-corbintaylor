# Rationale

I decided to put `formData` in `App.vue` because the step components do not own the data; they add to it. If the step components owned `formData`, it would be difficult to track the data because there would be three or four different values that contribute to it. It is easier to keep it all in one place.

I used `computed()` within `Step1.vue` to provide a message displaying the total number of invalid fields. It would have been more work to implement that message without `computed()` because I would have to create a render function and call it instead of just declaring a `computed()` value and referencing it within the `<template>`.

I handled focus management between steps by creating an `async` function called `handleLoadFocus()`. This function uses `nextTick()` to ensure that the elements are loaded, then it applies focus to the first input or element on the page. This matters for keyboard users because it provides a starting location. Without it, a keyboard user might be a little lost.

I forgot that the values stored using `v-model` are strings, so I was surprised when my `age` input was not working. I was able to easily fix it by using `v-model.number`.