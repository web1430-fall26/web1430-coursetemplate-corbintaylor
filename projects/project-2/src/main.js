// Initializes the chapter selection and search, the preferences, the next/previous navigation, 
// and the additional details.

import { initBookSelect, handleChapterSelect, handleChapterSearch,
         handlePreferences, handleNext, handlePrev, handleMoreDetails } from './events.js';

const chapterState = { currentChapter: null };

window.addEventListener('load', () => {
    import('./style.css');
});

document.addEventListener('DOMContentLoaded', async () => {
    const books = await initBookSelect();
    await handleChapterSearch(books, chapterState);
    handleChapterSelect(books);
    await handleNext(chapterState);
    await handlePrev(chapterState);
    handlePreferences();
    handleMoreDetails();
});