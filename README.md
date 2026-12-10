# Dynamic CV

## Overview
- This project renders a CV from a JSON file into an HTML document.
- The user can edit a JSON file to include their own academic and professional information, and have it rendered neatly and clearly into a web page. 
- I wanted to display my own CV as a webpage in the style that I prefer when using DOCX files converted to PDF. The eventual aim is for it to be able to take two versions of my CV; as a developer, and my former career as a teacher. The data would be different, but the style and formatting would look the same.
- You can view the CV webpage [here](https://actiontemple.github.io/cv/teacher_cv.html "Hover tooltip text")

## Screenshots

<div>
  <a href="https://actiontemple.github.io/cv/teacher_cv.html"><img src="CV-thumbnail-1.png" width="500" style="display:block;"></a>
  <a href="https://actiontemple.github.io/cv/teacher_cv.html"><img src="CV-thumbnail-2.png" width="500" style="display:block;"></a>
</div>

## Features

The project consists of an HTML file which provides the structure of the CV page, a CSS file which creates a grid style of grey and white boxes in which table data is displayed, a JSON file consisting of nested key-value pairs comprising the user's CV data, and a JavaScript program which runs when the HTML file is loaded, retrieving data from the JSON file using the Fetch API which then populates the HTML file.
The user may change the data in the JSON file to match their own education and work history.

## Concepts

- Separation of content (JSON), structure (HTML) and presentation (CSS)
- Asynchronous data retrieval using JavaScript's Fetch API
- Dynamic manipulation of the DOM using element IDs

## How it works

- `teacher_cv.html`: This is the only HTML file. Provides structure of content by defining elements into which the data is inserted, and links CSS and JS files.
- `getData.js`: This file retrieves the JSON response from `cv_data.json`, which is extracted into variables which are then returned. The returned data populates the HTML elements using their IDs. 
- `styles.css` implements `display: grid` with grey and white backgrounds to structure tables.

## Running locally

Project needs to be served by HTTP, since Fetch API is being used.
From the project's directory run:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000/teacher_cv.html in your browser.

## Possible future improvements

- Next step would be to adapt the project to support two versions of my CV with the same presentation and styling.
- Include a user-facing CV editor with persistent storage. This would likely need a backend with a database to facilitate user accounts with multiple CVs.
