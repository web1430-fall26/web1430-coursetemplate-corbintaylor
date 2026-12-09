# Course Reflection

1. I built an artwork query app. It allows users to search for artwork using an API provided by the Art Institute of Chicago. The features include searching for art, moving through paged results, and choosing a theme for the app.

2. Normalizing the artwork data was the hardest technical problem. It was difficult to put the caption format together because I had to combine different attributes from the JSON object that the API returns. I also had difficulty figuring out that I could just use the link for the image as the image source. I originally thought I had to do a separate `fetch` to retrieve the image.

3. If I started over, I would figure out a way to use the development server with the Art Institute of Chicago's API. For whatever reason, the server blocks API requests made from the development server, so I had to constantly run the build and open it from GitHub Pages to test. Finding a way around that would quicken the development process.

4. I honestly had almost no idea what "accessible" meant when I started this course. I think I knew that you could put alternative text for images, but that was about it. I realize now that it includes proper ARIA attributes on custom elements to ensure that users with screen readers can easily navigate the page. It also includes having proper labels for forms, adequate color contrast, focus control, and keyboard accessibility. An accessible website is one that can meet the needs of as many users as possible. 

5. I'm proud that I was able to do this project using Vue. There wasn't a lot of practice for using Vue in this course, so it feels good to have been able to complete a project using it. That's a useful skill that I will be able to use in future projects or jobs. 