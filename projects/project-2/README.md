# Bible Chapter Query

## Audience and Problem Statement

This app is for college students who read the Bible. Some college students want to read the Bible, but between homework, a job, and other commitments, finding time can be difficult. This app will provide a way to easily find a chapter of the Bible to read wherever a college student may be, without the need of dusting off a physical copy. 

## Setup and Run Steps

Selecting a chapter:
1. On page load, the last queried chapter or Genesis 1 is shown. 
2. To search for a book, use the dropdown next to the label that says, "Book:". Select the desired book.
3. To search for a specific chapter within that book, use the dropdown next to the label that says, "Chapter:".
4. Click the "Search" button when the desired book and chapter are selected.
5. The corresponding chapter is fetched and rendered underneath the "Additional Details" button.

Selecting preferences:
1. To select a theme, navigate to the first radio under the "Preferences" subtitle. Select the desired theme by clicking the bubble next to the desired theme. Available themes: light and dark.
2. To select a font size, navigate to the second radio. Select the desired font size by clicking the correpsonding bubble. Available font sizes: Small (15px), Medium (20px), and Large (25px).
3. To select a font family, navigate to the third radio. Select the desired font family by clicking the corresponding bubble. Available font types: Helvetica, Times New Roman, and Apple Chancery. 
4. To reset the preferences, click the "Reset to Defaults" button.

Additional details:
- Click the "Additional Details" button under the "Reset to Defaults" button to view additional details about the chapter. This includes the chapter ID, the number of verses, and the copyright information.

Pagination:
1. Click the "Next Chapter" button, located after the chapter on the bottom of the page, to move to the next chapter of the Bible (Genesis 1 -> Genesis 2). 
2. Click the "Previous Chapter" button, located to the left of the "Next Chapter" button, to move to the previous chapter of the Bible (Genesis 2 -> Genesis 1).

## API Source and Attribution

Endpoint: [https://rest.api.bible](https://rest.api.bible)

The following attribution, located in the "Additional Details" section and at the end of each chapter, is required.
```
The Holy Bible, New International Version® NIV® Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.® Used by Permission of Biblica, Inc.® All rights reserved worldwide.
```

## Accessibility and QA Checks

- Color contrast meets WCAG AA.
- Focus is directed at the additional details that appear when clicking the "Additional Details" button.
- When issues occur with the API fetch (loading, error, or empty), a descriptive message is shown to the user.
- The appropriate ARIA labels are in use.
- Interactive elements have labels.

## Known Limitations and Next Steps

The format for each chapter is minimal. The next step for this project would be to separate the verses so that each is its own paragraph. 

Only one translation of the Bible is available (New International Version). Adding additional translations would further enhance the user experience.

The last searched chapter is only available after refresh on the same tab. Closing the tab causes the information to be deleted. 