# Rationale

This app is for college students who read the Bible. Some college students want to read the Bible, but between homework, a job, and other commitments, finding time can be difficult. This app will provide a way to easily find a chapter of the Bible to read wherever a college student may be, without the need of dusting off a physical copy. 

On the initial load, Genesis 1 loads for the user automatically. Once the user has searched for a chapter, it is stored and reloaded on page reload, assuming the user has not closed their tab. Searching for a chapter using the dropdowns at the top of the page triggers `handleChapterRequest()` in `events.js`, which also triggers `fetchChapter()` in `api.js` and `normalizeChapter()` in `normalize.js`. `handleChapterRequest()` takes care of the status messages, like loading, empty, and error, and also provides a normalized chapter. The chapter is then rendered by `renderChapter()` in `render.js`, which uses the normalized chapter to add to an existing `<article>` element. By this point, the chapter is visible to the user.

My normalization function protects the rest of the app from API inconsistency by having optional replacements if data is not available. An example would be for the `next` field:
```
chapter.data.next?.id ?? null
```
The `?.` safely checks the ID by not attempting to access it if `next` is null. The `??` ensures that the value is set to null if the ID for `next` is null or undefined. This protection allows the "Next Chapter" button to be accurately enabled or disabled based on whether there is a next chapter ID.

To support a different API with the same UI, I would have to change the fetch and normalization functions to ensure that the new API is used and the fields are accessed according to the new JSON object format. As long as the new API can supply the same data, nothing else needs to change. 

The key takeaways from the API viability check were that there are only 5,000 free API requests per month and that a copyright statement is required for using the NIV. Not too much needed to change for rate limit, but I did implement a little bit of caching by storing the last searched chapter in `sessionStorage`, thus reducing the number of API requests by a small degree. As for the required copyright statement, I had to ensure that it was present, which wasn't too difficult to do. 