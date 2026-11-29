# Data Plan

## Normalized Object Shape

```
{
    id: '28067',
    imageId: '4e7f3081-179a-af18-8abd-7908a7ae8c4e',
    caption: 'Pablo Picasso. The Old Guitarist, 1903. The Art Institute of Chicago.',
    alt: 'Painting, mostly in shades of blue, of a thin, bent, older man wearing ragged clothes and sitting cross-legged playing a guitar positioned upright in his lap.''
}
```

### Types:

- id: string
- imageId: string
- caption: string
- alt: string

### Sources:

- id: `response.data[i].id`
- imageId: `response.data[i].image_id`
- caption: `${response.data[i].artist_display}. ${response.data[i].title}, ${response.data[i].data_end}. The Art Institute of Chicago.` (Artist name split using '\n')
- alt: `response.data[i].thumbnail.alt_text`

## localStorage

- Key name: `theme_pref`
- Value shape: `{ theme: 'light' or 'dark' }`
- This value will be read on DOM load and when changes occur to it. It will be written when the user selects the "light" or "dark" checkbox.

## UI States

1. Initial
2. Loading
3. Empty
4. Error
5. Loaded

## Where the State Lives

The theme preference will be stored in `localStorage`. The fetched artwork array will be stored within `App.vue` which is the parent component. `App.vue` will also contain the initial and loaded components and will be in charge of transitioning. The loading, empty, and error states will be messages that appear in the loaded component.  