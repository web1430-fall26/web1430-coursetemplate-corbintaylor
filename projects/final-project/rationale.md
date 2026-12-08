# Rationale

## Audience and Problem

It can be difficult to search for artwork based on a specific query. This app allows art enthusiasts in the community to easily search for artwork that relates specific search terms and display the results in an organized format.

## Technical Decision for Improved UX

When I initially created the app, I displayed all of the fetched artwork on one page. That ended up being somewhat chaotic and difficult to digest visually. To fix this issue, I split up the artwork into pages. This required me to calculate how many pieces of art would be displayed on each page and render that number exactly. Including pages improved the user experience by simplifying the page and allowing users to focus on a small chunk of art before moving on.

## Code Organization

The code is written using Vue, so there is a main parent component called `App.vue`. Within the components folder, there are child components that represent parts of the page. `Preferences.vue` is the theme selection component that allows the user to choose a theme. This component also handles how that value is stored in `localStorage`. `Search.vue` is the search bar component that allows the user to type in search terms. Those search terms are then passed to `App.vue`. `Results.vue` displays an artwork set to the page and does not perform any calculations or create any data. `Pagination.vue` handles the page of artwork displayed. Finally, `App.vue` owns the artwork array and handles fetch, normalization, and page functions. 

## Lighthouse Score

My app received a score of 100 in all categories. To get these scores, I added a main landmark, a meta description, and ensured that there were no errors in the console. The app also doesn't load very much initially, increasing performance. 