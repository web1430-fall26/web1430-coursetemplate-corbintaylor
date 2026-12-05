# Notes

## Baseline Scores (mobile)
- Performance: 78
- Accessibility: 98
- Best Practices: 96
- SEO: 90

## Issues found

### Performance
1. Layout shift culprits - occurs when elements move or change without any user interaction - `<div id="chapter-container">`
2. Network dependency tree - to get to the page, the URL goes through too many folders - URL
3. Render-blocking requests - a request for a file makes the page load slower - line 6 in `main.js`

### Accessibility
1. Document does not have a main landmark - the document is missing a `<main>` element in the HTML file - `index.html`

### Best Practices
1. Browser errors were logged to the console - there was an issue with the code that was reported by the browser - a favicon element

### SEO
1. Document does not have a meta description - there is no concise summary of the page that can be put in the search results - `index.html`

## Fixes

1. Layout shift
- I put the next and previous buttons above the chapter rather than below.
- `index.html`, line 70
- This change prevents the loaded chapter from pushing the buttons down, fixing the layout shift.

2. Main landmark
- I put a `<main>` tag in.
- `index.html`, line 9
- The `<main>` tag was missing, but now it is present.

3. Browser errors
- I added empty data for the icon.
- `index.html`, line 7
- This should prevent the browser from making a request for a favicon that doesn't exist.

4. Meta description
- I added a description using a `<meta>` tag.
- `index.html`, line 6
- This allows a search in Google to display a short description underneath the website link, thus improving SEO.

5. Render-blocking requests
- I added an event listener to the window that imports `style.css`.
- `main.js`, line 9
- This allows the CSS file to be deferred rather than loaded initially.

Note. I tried implementing what I said in 5, but it didn't work. The other suggestions to improve the performance of my webpage look like they are beyond my capabilities. 

## Final Scores (mobile)
- Performance: 99 (+11)
- Accessibility: 100 (+2)
- Best Practices: 100 (+4)
- SEO: 100 (+10)

## Process Reflection

The browser error surprised me the most because I didn't know that the browser would automatically try to request a favicon. I didn't think I'd have to override that behavior.

Fixing the layout shift had the biggest impact on my performance score. It gave me 11 more points.

One accessibility issue that Lighthouse doesn't detect automatically is keyboard traps (tabbing into somewhere and not being able to tab out). This can be tested for by manually tabbing through all elements on the page to check for problem locations. 