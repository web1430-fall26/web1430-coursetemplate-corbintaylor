# Artwork Query

## Audience and Problem Statement

It can be difficult to search for artwork based on a specific query. This app allows art enthusiasts in the community to easily search for artwork that relates specific search terms and display the results in an organized format.

## Setup and Run Steps

Selecting a theme:
1. At the top of the page, navigate to the radio that says, "Theme".
2. Select the desired theme. Available options: light or dark.
3. The theme is automatically rendered to the page and saved to localStorage.

Searching for artwork:
1. Towards the top of the page, navigate to the search bar that says, "Search Artwork".
2. Click on the search bar and type a search term. The search term could be an artist, a style, or a particular object or idea. 
3. Click the "Search" button to search for artwork based on the provided search terms.
4. Artwork related to the search terms will automatically appear below the search bar. A caption is also displayed underneath each artwork with the artist name, title, date, and an attribution to the Art Institute of Chicago.

Pagination:
1. After searching for artwork, the results are automatically organized into pages. Each page has six pieces of art with captions.
2. Below the loaded artwork, "Next page" and "Previous page" buttons are displayed. Click "Next page" to load the next page of artwork. Click "Previous page" to load the previous page of artwork. 

Developer commands:
1. `npm install`: installs the necessary JavaScript code packages for the project.
2. `npm run dev`: creates a development server using Vite. Note: The API rejects requests made from within the development server.
3. `npm run build`: creates an optimized version of the app using Vite. These files can be deployed. Note: make sure to remove the `/`s within the `src` and `link` attributes of the `<script>` and `<link>` elements in `index.html`. An example of what these elements should look like is shown below:
```
<script type="module" crossorigin src="assets/index-B9Ga3l1Q.js"></script>
<link rel="stylesheet" crossorigin href="assets/index-BdOqk_yQ.css">
```

## API Source and Attribution

Endpoint for artwork information: `https://api.artic.edu/api/v1`

Endpoint for artwork images: `https://www.artic.edu/iiif/2/`

No attribution is required, but the Art Institute of Chicago requests that this caption format be used:
```
Artist name. Title, date. The Art Institute of Chicago.
```

## Accessibility and QA Checks

- Color contrast meets WCAG AA.
- Descriptive messages appear to communicate the state of a fetch (loading, error, or empty).
- Appropriate ARIA labels are in use.
- Each image has a descriptive alternative text.
- Inputs have labels.

## Screen Reader Test

The page on Canvas for the steps was disabled. However, a screen reader can be used to successfully navigate the page. 

## Limitations

- This app currently requests 30 pieces of artwork. This number could be increased or changed in future development.
- Only one preference (theme) is stored in `localStorage`. The functions would have to be adjusted to handle more preferences.
- The data for the API can be somewhat inconsistent, especially for the artist and image. Future development would require a more robust extraction method for the artist. Currently, the artist is extracted from the `artist_display` attribute based on a `\n` character, but due to varying formats for the `artist_display` attribute, that method may or may not yield the artist. 

## AI Usage

AI was used for minor bug fixes and logic issues. 