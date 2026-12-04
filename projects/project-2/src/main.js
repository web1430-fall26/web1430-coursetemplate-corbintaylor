// Initializes the chapter selection and search.

import { initBookSelect, handleChapterSelect, handleChapterSearch,
         handlePreferences, handleNext, handlePrev, handleMoreDetails } from './events.js';
import './style.css'

const chapterState = { currentChapter: null };

document.addEventListener('DOMContentLoaded', async () => {
    const books = await initBookSelect();
    await handleChapterSearch(books, chapterState);
    handleChapterSelect(books);
    await handleNext(chapterState);
    await handlePrev(chapterState);
    handlePreferences();
    handleMoreDetails();
});