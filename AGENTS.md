# Quotes Webpage Plan

## Goal
Build a static webpage to host quotes, which can be easily hosted on GitHub Pages. 

## Features
- **Data Structure**: Each quote has:
  1. Content (text)
  2. Added time (date)
  3. Author (string)
  4. Comments (optional string)
  5. Link (optional URL)
  6. Tags (array of strings, defaults to `["no-tag"]` if empty)
- **UI Layout**:
  - **Top**: A large search box to filter quotes by content, author, comments, or links.
  - **Left Sidebar**: A list of all unique tags. Clicking a tag filters the quotes.
  - **Main Area (Right)**: A list of quotes. Displays all details. If a link exists, the quote content is clickable and opens in a new tab.

## Implementation Steps
1. **Setup**: Create `index.html`, `styles.css`, `app.js`, and a `quotes.md` file for data.
2. **Data**: Populate `quotes.md` with some sample data using a simple Markdown block format (separated by `---`).
3. **UI Skeleton**: Build the HTML structure (Header with search, Main with sidebar for tags and section for quotes).
4. **Styling**: Add CSS for a clean, modern look (using CSS variables, Flexbox/Grid).
5. **Logic (app.js)**:
   - Fetch and load `quotes.md` text.
   - Parse the Markdown text blocks into JavaScript objects (extracting quotes from blockquotes `>` and metadata from list items `- **Key**: Value`).
   - Extract and render unique tags.
   - Render quotes.
   - Implement search functionality (across content, author, comments, links).
   - Implement tag filtering.
   - Handle the conditional link wrapping for quote content.
6. **Testing**: Open locally and ensure all filters and links work correctly.
