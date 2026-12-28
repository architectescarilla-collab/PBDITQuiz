Feedback Desk guide

0 of 21 exercises done

1. [Phase 1 Set up the project](#phase-1)
   1. [1 Create the folder and files](#ex-1)
2. [Phase 2 HTML: the structure](#phase-2)
   1. [2 The document head](#ex-2)
   2. [3 The header and navigation](#ex-3)
   3. [4 The intro, search tools and comment list](#ex-4)
   4. [5 The add/edit form and About section](#ex-5)
   5. [6 The details popup, toast and footer](#ex-6)
3. [Phase 3 CSS: the design](#phase-3)
   1. [7 Variables, base styles and buttons](#ex-7)
   2. [8 The header and intro](#ex-8)
   3. [9 The toolbar and comment list](#ex-9)
   4. [10 Loading, error and empty states, plus the form](#ex-10)
   5. [11 The details popup, toast and footer](#ex-11)
   6. [12 Media queries: make it responsive](#ex-12)
4. [Phase 4 JavaScript foundations](#phase-4)
   1. [13 Settings and app state](#ex-13)
   2. [14 DOM references](#ex-14)
   3. [15 Helper functions](#ex-15)
5. [Phase 5 Talk to the API](#phase-5)
   1. [16 GET, POST, PUT and DELETE](#ex-16)
6. [Phase 6 Show and search the comments](#phase-6)
   1. [17 Render the comments](#ex-17)
   2. [18 Search and filter](#ex-18)
7. [Phase 7 The form and user actions](#phase-7)
   1. [19 Validate the form](#ex-19)
   2. [20 Edit, submit and delete](#ex-20)
   3. [21 Event listeners: connect everything](#ex-21)

# Build Feedback Desk, one exercise at a time

21 short exercises in 7 phases. Each one adds a working piece, and after Exercise 21 your `index.html`, `style.css` and `app.js` match the finished project line for line: 1464 lines that fetch, show, search, add, edit and delete comments from JSONPlaceholder.

1. **Try it first**  
   Read the problem and write the code yourself.
2. **Stuck? Open the hint**  
   Hints point the way without giving the answer.
3. **Check, then compare**  
   Run the check in the browser, match the expected result, then open the solution.

## What you’ll build

```
PBDIT12_FinalProject/
├── index.html   # Phase 2: the page structure
├── style.css    # Phase 3: the design and responsive layout
├── app.js       # Phases 4–7: fetching, showing, searching, saving
└── images/
    └── logo.svg # Phase 1
```

Your progress is saved in this browser. Requirements: Chrome or Edge, VS Code (the Live Server extension is handy), and an internet connection. Solution line numbers match the finished files. Keep DevTools open (F12 → Console) while you work.

Phase 1 Exercise 1

## Set up the project

Create the project folder, the three empty files and the logo.

Builds

`PBDIT12_FinalProject/` with empty files

Checkpoint

The folder matches the structure below and `images/logo.svg` opens as a small speech-bubble icon.

Exercise 1

### Create the folder and files

project folder Best practice

#### Problem

Create a folder named `PBDIT12_FinalProject`. Inside it, create `index.html`, `style.css`, `app.js` and an `images/` folder. In `images/`, create `logo.svg` with the speech-bubble logo.

#### Why it matters

The brief asks for external HTML, CSS and JavaScript files in a folder with an exact name. Keeping each language in its own file is what lets three people work on the app at the same time without overwriting each other.

Expected result

```
PBDIT12_FinalProject/
├── index.html
├── style.css
├── app.js
└── images/
    └── logo.svg
```

Hint

- In VS Code: **File → Open Folder**, then use the **New File** and **New Folder** buttons in the Explorer.
- An SVG is just text, so you can type it into `logo.svg` like any other file.
- Confirm the folder name with your instructor. The brief says `PBDIT12_FinalProject` on one page and `PBDIT11_FinalProject` on the checklist.

Solution and explanation

images/logo.svg

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="4" y="6" width="48" height="36" rx="6" fill="#1d3557"/>
  <path d="M16 42 L16 54 L28 42 Z" fill="#1d3557"/>
  <rect x="13" y="16" width="30" height="4" rx="2" fill="#f4d35e"/>
  <rect x="13" y="25" width="22" height="4" rx="2" fill="#ffffff"/>
  <circle cx="52" cy="44" r="9" fill="#2a9d8f"/>
  <path d="M48 44 l3 3 l5 -6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

#### Explanation

- **Three files, three jobs** `index.html` is the skeleton (what’s on the page), `style.css` the paint (how it looks), `app.js` the electricity (what it does).
- **`viewBox="0 0 64 64"`** The drawing uses a 64 × 64 grid, so it scales sharply to any size: 36px in the header, 16px in the browser tab.

- [ ] Mark exercise 1 as done

Phase 2 Exercises 2–6

## HTML: the structure

Write `index.html` from top to bottom. Nothing looks nice yet; that comes in Phase 3.

Builds

`index.html`

Checkpoint

Opening `index.html` in Chrome shows a plain, unstyled page with the title, search box, form and About text.

Exercise 2

### The document head

index.html HTML Responsive

#### Problem

Start `index.html` with the HTML5 doctype and `<html lang="en">`. In the `<head>`, add:

- `<meta charset="UTF-8">` and a viewport meta tag for phones
- the title **Feedback Desk – Comment Viewer**
- a favicon link to `images/logo.svg`
- Google Fonts: Bricolage Grotesque (weights 500, 700, 800) and Atkinson Hyperlegible (400, 700)
- a link to `style.css`

Then open the `<body>` tag. Don’t close it yet.

#### Why it matters

The head isn’t shown on the page, but it controls a lot: the viewport tag is the first requirement of responsive design, and the stylesheet link is what connects all of Phase 3.

#### Expected result

Open `index.html` in Chrome. The page is blank, and the browser tab shows **Feedback Desk – Comment Viewer** with the logo icon.

Hint

- The viewport tag is `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Two fonts in one link: `https://fonts.googleapis.com/css2?family=First+Font:wght@500;700&family=Second+Font:wght@400&display=swap`.
- `<link rel="stylesheet" href="style.css">` connects the stylesheet.

Solution and explanation

index.html, lines 1–14

```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Feedback Desk – Comment Viewer</title>
  <link rel="icon" href="images/logo.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Atkinson+Hyperlegible:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
```

#### Explanation

- **`<!DOCTYPE html>`** Tells the browser to use modern HTML5 rules.
- **Viewport tag** Without it, phones show a tiny zoomed-out desktop page. With it, the page fits the screen width.
- **`preconnect`** Starts connecting to Google’s font servers early, so the fonts load a little faster.
- **`display=swap`** Shows text in a fallback font right away, then swaps in the real font when it arrives.

- [ ] Mark exercise 2 as done

Exercise 3

### The header and navigation

index.html HTML Accessibility

#### Problem

Add a `<header class="site-header">`. Inside a `<div class="wrap header-inner">`, put:

- a brand link to `#comments` with the logo image and the text **Feedback Desk**
- a `<nav aria-label="Main navigation">` with a list of three links: Comments (`#comments`), Add comment (`#comment-form-section`) and About (`#about`)

After the header, open `<main class="wrap">`.

#### Why it matters

The brief requires a clear title and a navigation menu. Using `header` and `nav` instead of plain `div`s tells browsers and screen readers what each part is: that’s **semantic HTML**.

Hint

- A link that starts with `#` jumps to the element with that `id` on the same page.
- Give the logo `alt=""`: the name is right beside it, so screen readers shouldn’t read it twice.
- Classes like `wrap` and `header-inner` don’t do anything yet. Phase 3 uses them.

Solution and explanation

index.html, lines 15–33

```
  <!-- ===== HEADER + NAVIGATION ===== -->
  <header class="site-header">
    <div class="wrap header-inner">
      <a href="#comments" class="brand">
        <img src="images/logo.svg" alt="" width="36" height="36">
        <span>Feedback Desk</span>
      </a>
      <nav aria-label="Main navigation">
        <ul class="nav-list">
          <li><a href="#comments">Comments</a></li>
          <li><a href="#comment-form-section">Add comment</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="wrap">
```

#### Explanation

- **`<header>` and `<nav>`** Semantic elements: the header holds the app’s name; the nav holds the menu.
- **`aria-label="Main navigation"`** Gives the menu a name that screen readers announce.
- **`href="#comment-form-section"`** Jumps to the form you’ll add in Exercise 5, like a store directory pointing to an aisle.
- **`<main>`** Opens the main content area. You close it at the end of Exercise 5.

- [ ] Mark exercise 3 as done

Exercise 4

### The intro, search tools and comment list

index.html HTML Accessibility

#### Problem

Inside `<main>`, add:

- an intro `<section class="intro">` with an `<h1>` and a short paragraph
- a `<section id="comments">` containing a toolbar with a search box (`id="search-input"`, type `search`) and a post dropdown (`id="post-filter"`) whose only option is **All posts** with value `all`
- `<p id="result-count">` for the “Showing 12 of 500” text
- a loading box (`id="loading"`) with a spinner and “Loading comments…”, and an error box (`id="error-box"`) with `<p id="error-message">` and a **Try again** button (`id="retry-btn"`). Both start hidden.
- an **empty** `<ol id="comment-list">`, an empty-state message (`id="empty-state"`, hidden) and a hidden **Show more comments** button (`id="show-more-btn"`)

#### Why it matters

The empty list is the most important line here: JavaScript fills it with data from the API, which is what makes the display **dynamic**. The loading and error boxes are how the brief’s loading and error-handling requirement shows up on screen.

Hint

- Use exactly these `id`s: `app.js` looks for them by name, and one typo breaks it.
- The `hidden` attribute hides an element until JavaScript shows it.
- Connect each label to its input with `for` and `id`: `<label for="search-input">`.
- `aria-live="polite"` on the result count makes screen readers announce changes; `role="alert"` does the same, urgently, for the error box.

Solution and explanation

index.html, lines 34–80

```
    <!-- ===== INTRO ===== -->
    <section class="intro">
      <h1>Read, search and manage reader comments.</h1>
      <p>Comments are loaded live from the JSONPlaceholder API. Filter them by post, search by name or text, and add, edit or remove your own.</p>
    </section>

    <!-- ===== COMMENTS LIST ===== -->
    <section id="comments" class="comments-section" aria-labelledby="comments-heading">
      <h2 id="comments-heading" class="visually-hidden">Comments</h2>

      <!-- Search and filter tools -->
      <div class="toolbar">
        <div class="field field-search">
          <label for="search-input">Search</label>
          <input type="search" id="search-input" placeholder="Name, email or comment text" autocomplete="off">
        </div>
        <div class="field field-filter">
          <label for="post-filter">Post</label>
          <select id="post-filter">
            <option value="all">All posts</option>
          </select>
        </div>
      </div>

      <p id="result-count" class="result-count" aria-live="polite"></p>

      <!-- Loading and error messages -->
      <div id="loading" class="state-box" hidden>
        <span class="spinner" aria-hidden="true"></span>
        <p>Loading comments…</p>
      </div>

      <div id="error-box" class="state-box state-error" role="alert" hidden>
        <p id="error-message">Comments could not be loaded.</p>
        <button type="button" id="retry-btn" class="btn btn-primary">Try again</button>
      </div>

      <!-- Comments are inserted here by app.js -->
      <ol id="comment-list" class="comment-list"></ol>

      <p id="empty-state" class="empty-state" hidden>No comments match your search. Try a different word or choose “All posts”.</p>

      <div class="list-footer">
        <button type="button" id="show-more-btn" class="btn btn-ghost" hidden>Show more comments</button>
      </div>
    </section>
```

#### Explanation

- **`<ol id="comment-list"></ol>`** Starts empty. Every comment is added here by JavaScript.
- **`hidden`** The loading box, error box, empty message and Show more button all start hidden. JavaScript decides when to show each one.
- **`class="visually-hidden"`** The “Comments” heading is hidden from the eye but read by screen readers, so the section still has a name.
- **Only “All posts”** Post 1 to Post 100 are added by JavaScript after the data loads, so the list always matches the real data.

- [ ] Mark exercise 4 as done

Exercise 5

### The add/edit form and About section

index.html HTML Validation

#### Problem

Add `<section id="comment-form-section">` with `<h2 id="form-heading">Add a comment</h2>` and a form `id="comment-form"` with the `novalidate` attribute. Give it four fields, each followed by an empty error paragraph:

- **Post number**: `id="post-id"`, type `number`, min 1, max 100 → `<p class="field-error" id="post-id-error">`
- **Comment title**: `id="name"`, max 80 characters → `id="name-error"`
- **Email**: `id="email"`, type `email` → `id="email-error"`
- **Comment**: a `textarea` `id="body"`, max 500 characters, with a counter `<span id="char-count">0 / 500</span>` → `id="body-error"`

Add a submit button (`id="submit-btn"`, text **Add comment**) and a hidden **Cancel editing** button (`id="cancel-edit-btn"`). Then an About section (`id="about"`) explaining the API, and close `</main>`.

#### Why it matters

The same form both **adds** and **edits** comments: JavaScript changes its heading and button text. The error paragraphs are where validation messages appear without reloading, as the brief requires.

Hint

- `novalidate` turns off the browser’s own error popups, so your JavaScript can show clearer messages.
- Each error paragraph’s `id` is the field’s `id` plus `-error`. Exercise 19 depends on this pattern.
- Wrap each label, input and error in `<div class="field">`. The email and comment fields also get `field-wide`.
- The About text must say changes are **not** saved on the server. The brief requires explaining this limitation.

Solution and explanation

index.html, lines 81–130

```
    <!-- ===== ADD / EDIT FORM ===== -->
    <section id="comment-form-section" class="form-section" aria-labelledby="form-heading">
      <h2 id="form-heading">Add a comment</h2>
      <p class="form-hint">All fields are required.</p>

      <form id="comment-form" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="post-id">Post number</label>
            <input type="number" id="post-id" name="postId" min="1" max="100" placeholder="1 to 100">
            <p class="field-error" id="post-id-error"></p>
          </div>

          <div class="field">
            <label for="name">Comment title</label>
            <input type="text" id="name" name="name" maxlength="80" placeholder="A short title">
            <p class="field-error" id="name-error"></p>
          </div>

          <div class="field field-wide">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" placeholder="you@example.com">
            <p class="field-error" id="email-error"></p>
          </div>

          <div class="field field-wide">
            <label for="body">Comment</label>
            <textarea id="body" name="body" rows="5" maxlength="500" placeholder="Write your comment"></textarea>
            <div class="field-meta">
              <p class="field-error" id="body-error"></p>
              <span id="char-count" class="char-count">0 / 500</span>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" id="submit-btn" class="btn btn-primary">Add comment</button>
          <button type="button" id="cancel-edit-btn" class="btn btn-ghost" hidden>Cancel editing</button>
        </div>
      </form>
    </section>

    <!-- ===== ABOUT ===== -->
    <section id="about" class="about" aria-labelledby="about-heading">
      <h2 id="about-heading">About this app</h2>
      <p>Feedback Desk reads comments from <code>https://jsonplaceholder.typicode.com/comments</code>, a free practice API.</p>
      <p>When you add, edit or delete a comment, the app sends a real POST, PUT or DELETE request. JSONPlaceholder answers as if it worked, but it does not save anything. Your changes are kept in this page only and disappear when you reload.</p>
    </section>
  </main>
```

#### Explanation

- **`novalidate`** Without it, the browser shows its own popup before your JavaScript can run.
- **`id="post-id-error"`** Empty at first. JavaScript writes the error message here.
- **`maxlength="500"`** Stops typing at 500 characters; the counter shows how many are used.
- **`hidden` Cancel button** Only appears while editing an existing comment.
- **About text** States the simulated-persistence limitation in plain words, for users and for the panel.

- [ ] Mark exercise 5 as done

Exercise 6

### The details popup, toast and footer

index.html HTML Accessibility

#### Problem

Finish the page with:

- a `<dialog id="details-dialog">` showing one comment: a meta line (`id="details-meta"`), a title (`id="details-title"`), a description list with Comment ID, Post number and Email (`details-id`, `details-post`, `details-email`), the body (`id="details-body"`) and **Edit** and **Close** buttons (`details-edit-btn`, `details-close-btn`)
- a hidden toast message `<div id="toast" role="status">`
- a `<footer>` with the project name
- `<script src="app.js"></script>` as the last thing before `</body></html>`

#### Why it matters

This is the “view more information about a record” requirement. `<dialog>` is a built-in HTML popup, so you don’t need a library to make one.

#### Expected result

Checkpoint: HTML only. Black text, blue links, default form boxes. That’s correct: there’s no CSS yet.

Checkpoint: HTML only. Black text, blue links, default form boxes. That’s correct: there’s no CSS yet.

Hint

- A description list pairs labels and values: `<dl><div><dt>Email</dt><dd id="details-email"></dd></div></dl>`.
- The script goes at the very end so every element already exists when the JavaScript looks for it.

Solution and explanation

index.html, lines 131–164

```
  <!-- ===== DETAILS DIALOG ===== -->
  <dialog id="details-dialog" class="details-dialog" aria-labelledby="details-title">
    <article>
      <header class="details-header">
        <p class="details-meta" id="details-meta"></p>
        <h2 id="details-title"></h2>
      </header>
      <dl class="details-list">
        <div><dt>Comment ID</dt><dd id="details-id"></dd></div>
        <div><dt>Post number</dt><dd id="details-post"></dd></div>
        <div><dt>Email</dt><dd id="details-email"></dd></div>
      </dl>
      <p id="details-body" class="details-body"></p>
      <div class="dialog-actions">
        <button type="button" id="details-edit-btn" class="btn btn-ghost">Edit</button>
        <button type="button" id="details-close-btn" class="btn btn-primary">Close</button>
      </div>
    </article>
  </dialog>

  <!-- ===== TOAST MESSAGE ===== -->
  <div id="toast" class="toast" role="status" aria-live="polite" hidden></div>

  <!-- ===== FOOTER ===== -->
  <footer class="site-footer">
    <div class="wrap">
      <p>Feedback Desk · PBDIT 1-2 Frontend Web Development Final Project</p>
      <p>Data from JSONPlaceholder. Changes are not saved on the server.</p>
    </div>
  </footer>

  <script src="app.js"></script>
</body>
</html>
```

#### Explanation

- **`<dialog>`** Stays hidden until JavaScript calls `showModal()`. The browser handles the dark backdrop and the Escape key.
- **`role="status"`** Screen readers announce toast messages like “Comment added.”
- **Script at the end** If it were in the head, `document.getElementById` would run before the elements exist and return `null`.

- [ ] Mark exercise 6 as done

Phase 3 Exercises 7–12

## CSS: the design

Write `style.css` from top to bottom. Save after each exercise and refresh to watch the page change.

Builds

`style.css`

Checkpoint

The page has the navy header, the fonts, the toolbar and the form, and stacks into one column in phone view.

Exercise 7

### Variables, base styles and buttons

style.css CSS Best practice

#### Problem

Start `style.css` with:

- color, font and radius **variables** on `:root` (`--bg`, `--surface`, `--ink`, `--muted`, `--line`, `--teal`, `--teal-dark`, `--highlight`, `--danger`, `--danger-bg`, `--font-head`, `--font-body`, `--radius-sm`, `--radius-lg`)
- `box-sizing: border-box` on every element, and base styles for `body`, headings, links and `code`
- a `.wrap` class that centers content at a maximum of 960px
- `.visually-hidden`, `:focus-visible`, and button classes `.btn`, `.btn-primary` and `.btn-ghost`

#### Why it matters

Variables are your paint palette: choose `--ink` once, then use `var(--ink)` everywhere. To change the app’s main color, you change one line.

Hint

- Variables are defined like `--ink: #1d3557;` and used like `color: var(--ink);`.
- `*, *::before, *::after { box-sizing: border-box; }` makes widths include padding and borders.
- `scroll-padding-top: 80px` on `html` stops nav links from hiding headings under the sticky header.

Solution and explanation

style.css, lines 1–125

```
/* =========================================================
   Feedback Desk – style.css
   Sections: 1. Variables  2. Base  3. Header/Nav  4. Intro
             5. Toolbar  6. Comment list  7. States
             8. Form  9. Dialog  10. Toast  11. Footer
             12. Media queries
   ========================================================= */

/* ---------- 1. Variables (colors, fonts, spacing) ---------- */
:root {
  --bg: #e9eef2;
  --surface: #ffffff;
  --ink: #1d3557;
  --muted: #5b6b7f;
  --line: #cfd8e1;
  --teal: #2a9d8f;
  --teal-dark: #21867a;
  --highlight: #f4d35e;
  --danger: #b83227;
  --danger-bg: #fbe9e7;

  --font-head: "Bricolage Grotesque", "Segoe UI", Arial, sans-serif;
  --font-body: "Atkinson Hyperlegible", "Segoe UI", Arial, sans-serif;

  --radius-sm: 6px;
  --radius-lg: 14px;
}

/* ---------- 2. Base ---------- */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px; /* keeps headings visible under the sticky header */
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.6;
}

h1,
h2,
h3 {
  font-family: var(--font-head);
  line-height: 1.15;
  margin: 0 0 0.5em;
}

a {
  color: var(--ink);
}

code {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 4px;
  padding: 0.1em 0.35em;
  font-size: 0.9em;
  word-break: break-all;
}

.wrap {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

:focus-visible {
  outline: 3px solid var(--teal);
  outline-offset: 2px;
}

/* Buttons */
.btn {
  font: inherit;
  font-weight: 700;
  border-radius: var(--radius-sm);
  padding: 0.6rem 1.1rem;
  cursor: pointer;
  border: 2px solid transparent;
}

.btn:disabled {
  opacity: 0.6;
  cursor: wait;
}

.btn-primary {
  background: var(--ink);
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background: #14263f;
}

.btn-ghost {
  background: transparent;
  color: var(--ink);
  border-color: var(--line);
}

.btn-ghost:hover {
  border-color: var(--ink);
}
```

#### Explanation

- **`:root`** The top of the page. Variables here can be used anywhere.
- **`box-sizing: border-box`** The box-model fix: a 200px box stays 200px even with padding.
- **`.wrap`** `max-width: 960px` plus `margin: 0 auto` centers the content with room on the sides.
- **`:focus-visible`** A teal outline for keyboard users, so they can see where they are.

- [ ] Mark exercise 7 as done

Exercise 8

### The header and intro

style.css CSS Responsive

#### Problem

Style the header so it **sticks** to the top while scrolling, with the logo on the left and the menu on the right. Style the nav links and the intro heading, which should grow with the screen but stay between 2rem and 3.1rem.

#### Why it matters

This is your first **Flexbox** layout, one of the techniques the brief asks for.

Hint

- `position: sticky; top: 0;` keeps an element at the top once you scroll to it.
- `display: flex; justify-content: space-between;` pushes the first and last children to opposite edges.
- `clamp(min, preferred, max)`: try `clamp(2rem, 5vw, 3.1rem)`.

Solution and explanation

style.css, lines 126–197

```
/* ---------- 3. Header / Navigation ---------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--ink);
  color: #fff;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 64px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: #fff;
  text-decoration: none;
  font-family: var(--font-head);
  font-weight: 800;
  font-size: 1.25rem;
}

.brand img {
  background: #fff;
  border-radius: 8px;
  padding: 3px;
}

.nav-list {
  display: flex;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-list a {
  display: block;
  color: #fff;
  text-decoration: none;
  padding: 0.4rem 0.75rem;
  border-radius: var(--radius-sm);
}

.nav-list a:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* ---------- 4. Intro ---------- */
.intro {
  padding: 3rem 0 2rem;
  max-width: 40rem;
}

.intro h1 {
  font-size: clamp(2rem, 5vw, 3.1rem);
  font-weight: 800;
  letter-spacing: -0.02em;
}

.intro p {
  color: var(--muted);
  font-size: 1.1rem;
  margin: 0;
}
```

#### Explanation

- **`position: sticky`** Scrolls normally until it reaches the top, then stays there.
- **Flexbox** `display: flex` puts children in a row; `align-items: center` lines them up vertically.
- **`clamp()`** A font size that adapts to the screen without media queries.

- [ ] Mark exercise 8 as done

Exercise 9

### The toolbar and comment list

style.css CSS Responsive

#### Problem

Use **CSS Grid** for the toolbar (search box takes the free space, dropdown is 220px) and for each comment row (48px avatar, flexible text, buttons). Also:

- hide the list’s box when it’s `:empty`
- give comments added this session (class `is-local`) a teal bar on the left
- show only two lines of each comment’s text
- make search matches (`<mark>`) look like a highlighter stroke
- style the View, Edit and Delete buttons (`.action-btn`, with `.danger` in red)

#### Why it matters

Grid is like drawing columns on paper. It’s the second layout technique the brief asks for, and it keeps every comment row perfectly aligned.

Hint

- `grid-template-columns: 1fr 220px;` makes two columns: one flexible, one fixed.
- `1fr` means “one share of the remaining space”; `auto` means “just wide enough for the content”.
- Two-line clamp: `display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;`.
- A highlighter look: a `linear-gradient` background that’s transparent at the top and bottom.

Solution and explanation

style.css, lines 198–375

```
/* ---------- 5. Toolbar (search + filter) ---------- */
.toolbar {
  display: grid;
  grid-template-columns: 1fr 220px;
  gap: 1rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.field label {
  font-weight: 700;
  font-size: 0.9rem;
}

.field input,
.field select,
.field textarea {
  font: inherit;
  color: var(--ink);
  background: #fff;
  border: 2px solid var(--line);
  border-radius: var(--radius-sm);
  padding: 0.55rem 0.7rem;
  width: 100%;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  border-color: var(--teal);
  outline: none;
}

.result-count {
  color: var(--muted);
  font-size: 0.95rem;
  margin: 1.25rem 0 0.5rem;
}

/* ---------- 6. Comment list ---------- */
.comment-list {
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.comment-list:empty {
  display: none;
}

.comment-item {
  display: grid;
  grid-template-columns: 48px 1fr auto;
  gap: 1rem;
  padding: 1.25rem;
  border-bottom: 1px solid var(--line);
}

.comment-item:last-child {
  border-bottom: none;
}

/* Comments added in this session get a teal marker */
.comment-item.is-local {
  box-shadow: inset 4px 0 0 var(--teal);
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-family: var(--font-head);
  font-weight: 800;
  font-size: 1.2rem;
  color: #fff;
}

.comment-content {
  min-width: 0; /* lets long emails wrap inside the grid */
}

.comment-title {
  font-size: 1.1rem;
  margin: 0 0 0.15rem;
  text-transform: capitalize;
}

.comment-meta {
  margin: 0 0 0.5rem;
  color: var(--muted);
  font-size: 0.9rem;
  overflow-wrap: anywhere;
}

.post-tag {
  display: inline-block;
  background: var(--bg);
  border-radius: 4px;
  padding: 0 0.4rem;
  margin-right: 0.4rem;
  color: var(--ink);
  font-weight: 700;
}

.local-tag {
  display: inline-block;
  color: var(--teal-dark);
  font-weight: 700;
  margin-left: 0.4rem;
}

.comment-body {
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Search matches look like a highlighter pen */
mark {
  background: linear-gradient(transparent 15%, var(--highlight) 15%, var(--highlight) 90%, transparent 90%);
  color: inherit;
  padding: 0 1px;
}

.comment-actions {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.action-btn {
  font: inherit;
  font-size: 0.9rem;
  font-weight: 700;
  background: none;
  border: none;
  color: var(--ink);
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  text-align: left;
}

.action-btn:hover {
  background: var(--bg);
}

.action-btn.danger {
  color: var(--danger);
}

.action-btn.danger:hover {
  background: var(--danger-bg);
}

.list-footer {
  display: flex;
  justify-content: center;
  padding: 1.25rem 0 0;
}
```

#### Explanation

- **`grid-template-columns: 48px 1fr auto`** Avatar, text, buttons: three columns that line up in every row.
- **`min-width: 0`** Lets long emails wrap inside the grid instead of pushing the layout wider.
- **`box-shadow: inset 4px 0 0`** A colored bar inside the left edge, without changing the row’s size.
- **`mark` gradient** Yellow only in the middle band of the line, like a real highlighter pen.

- [ ] Mark exercise 9 as done

Exercise 10

### Loading, error and empty states, plus the form

style.css CSS Validation

#### Problem

Style:

- the loading and error boxes (`.state-box`, `.state-error`), making sure `[hidden]` boxes really disappear
- a spinning circle (`.spinner`) using `@keyframes`
- the dashed empty-state box
- the form section, with a teal glow when it has the class `is-editing`
- a two-column form grid (180px and the rest), red borders on `.field.has-error` inputs, and red `.field-error` text
- the About section

#### Why it matters

These styles are what users see while waiting, when something fails, and when they make a mistake. Clear states are part of good error handling, not just decoration.

Hint

- `display: flex` overrides the `hidden` attribute, so add `.state-box[hidden] { display: none; }`.
- A spinner is a circle with one colored side: `border-top-color: var(--teal);` plus `animation: spin 0.8s linear infinite;`.
- Give `.field-error` a `min-height` so the form doesn’t jump when a message appears.

Solution and explanation

style.css, lines 376–510

```
/* ---------- 7. Loading / error / empty states ---------- */
.state-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  text-align: center;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 2.5rem 1rem;
}

.state-box[hidden] {
  display: none;
}

.state-box p {
  margin: 0;
}

.state-error {
  background: var(--danger-bg);
  border-color: #e7b6b0;
  color: var(--danger);
  font-weight: 700;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 4px solid var(--line);
  border-top-color: var(--teal);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.empty-state {
  background: var(--surface);
  border: 2px dashed var(--line);
  border-radius: var(--radius-lg);
  padding: 2rem 1rem;
  text-align: center;
  color: var(--muted);
}

/* ---------- 8. Form ---------- */
.form-section {
  margin-top: 3.5rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
}

.form-section.is-editing {
  border-color: var(--teal);
  box-shadow: 0 0 0 3px rgba(42, 157, 143, 0.25);
}

.form-section h2 {
  font-size: 1.6rem;
}

.form-hint {
  color: var(--muted);
  margin: 0 0 1.25rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 1rem 1.25rem;
}

.field-wide {
  grid-column: 1 / -1;
}

.field textarea {
  resize: vertical;
}

.field.has-error input,
.field.has-error textarea {
  border-color: var(--danger);
}

.field-error {
  color: var(--danger);
  font-size: 0.9rem;
  font-weight: 700;
  margin: 0;
  min-height: 1.3em;
}

.field-meta {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.char-count {
  color: var(--muted);
  font-size: 0.85rem;
  white-space: nowrap;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
}

/* ---------- About ---------- */
.about {
  margin: 3.5rem 0;
  max-width: 42rem;
}

.about h2 {
  font-size: 1.6rem;
}

.about p {
  color: var(--muted);
}
```

#### Explanation

- **`.state-box[hidden]`** Fixes a common bug: CSS `display` beats the `hidden` attribute unless you handle it.
- **`@keyframes spin`** Rotates the circle to 360°, forever.
- **`.field.has-error input`** JavaScript adds `has-error` to a field; CSS turns its border red.
- **`.form-section.is-editing`** A visual cue that you’re changing an existing comment, not adding one.

- [ ] Mark exercise 10 as done

Exercise 11

### The details popup, toast and footer

style.css CSS

#### Problem

Style the details `<dialog>` (max 560px wide, with a darkened backdrop), its description list and buttons, the toast message pinned to the bottom center of the screen (red when it has `is-error`), and the footer.

#### Why it matters

These finish the look of every element from Exercise 6.

Hint

- The dark area behind a dialog is styled with `.details-dialog::backdrop`.
- Center a fixed element: `left: 50%; transform: translateX(-50%);`.
- Put the dialog’s padding on the `article` inside it, so clicks on the backdrop can be detected in Exercise 21.

Solution and explanation

style.css, lines 511–602

```
/* ---------- 9. Details dialog ---------- */
.details-dialog {
  width: min(560px, calc(100% - 2rem));
  border: none;
  border-radius: var(--radius-lg);
  padding: 0; /* padding is on the article so backdrop clicks are detected correctly */
  color: var(--ink);
}

.details-dialog > article {
  padding: 1.75rem;
}

.details-dialog::backdrop {
  background: rgba(29, 53, 87, 0.55);
}

.details-meta {
  color: var(--muted);
  margin: 0 0 0.25rem;
}

.details-header h2 {
  text-transform: capitalize;
}

.details-list {
  display: grid;
  gap: 0.4rem;
  margin: 1rem 0;
  padding: 1rem 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.details-list div {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 0.5rem;
}

.details-list dt {
  font-weight: 700;
}

.details-list dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.details-body {
  white-space: pre-line;
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

/* ---------- 10. Toast ---------- */
.toast {
  position: fixed;
  left: 50%;
  bottom: 1.5rem;
  transform: translateX(-50%);
  max-width: calc(100% - 2rem);
  background: var(--ink);
  color: #fff;
  padding: 0.8rem 1.2rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
  z-index: 20;
}

.toast.is-error {
  background: var(--danger);
}

/* ---------- 11. Footer ---------- */
.site-footer {
  background: var(--ink);
  color: #d6dee8;
  padding: 1.5rem 0;
  font-size: 0.9rem;
}

.site-footer p {
  margin: 0.2rem 0;
}
```

#### Explanation

- **`::backdrop`** A built-in pseudo-element for the area behind an open dialog.
- **`position: fixed`** The toast stays at the bottom of the screen even while you scroll.
- **`width: min(560px, calc(100% - 2rem))`** 560px on desktop, but never wider than the screen on phones.

- [ ] Mark exercise 11 as done

Exercise 12

### Media queries: make it responsive

style.css CSS Responsive

#### Problem

Add media queries:

- **720px and below:** toolbar and form become one column; comment rows become avatar + text, with the buttons moving under the text in a row
- **520px and below:** the header stacks vertically, and the dialog shows labels above values
- **Reduced motion:** turn off smooth scrolling and slow the spinner

#### Why it matters

This is the brief’s responsive design requirement. A media query is an “if” statement for CSS: “if the screen is this narrow, use these rules instead.”

#### Expected result

Checkpoint: fully styled. The list area is empty because there’s no JavaScript yet.

Checkpoint: fully styled. The list area is empty because there’s no JavaScript yet.

Hint

- Syntax: `@media (max-width: 720px) { .toolbar { grid-template-columns: 1fr; } }`.
- To move the buttons under the text: `.comment-actions { grid-column: 2; flex-direction: row; }`.
- Test with F12, then **Ctrl+Shift+M**, and pick a phone.

Solution and explanation

style.css, lines 603–674

```
/* ---------- 12. Media queries (responsive design) ---------- */

/* Tablets and small laptops */
@media (max-width: 720px) {
  .toolbar {
    grid-template-columns: 1fr;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .comment-item {
    grid-template-columns: 40px 1fr;
  }

  .avatar {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }

  /* Action buttons move under the comment text */
  .comment-actions {
    grid-column: 2;
    flex-direction: row;
    flex-wrap: wrap;
  }
}

/* Phones */
@media (max-width: 520px) {
  .header-inner {
    flex-direction: column;
    align-items: flex-start;
    padding: 0.6rem 0;
    gap: 0.3rem;
  }

  .nav-list a {
    padding: 0.3rem 0.6rem;
    font-size: 0.95rem;
  }

  html {
    scroll-padding-top: 110px;
  }

  .intro {
    padding-top: 2rem;
  }

  .form-section {
    padding: 1.25rem;
  }

  .details-list div {
    grid-template-columns: 1fr;
    gap: 0;
  }
}

/* Respect users who prefer less motion */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .spinner {
    animation-duration: 2s;
  }
}
```

#### Explanation

- **`max-width: 720px`** The rules inside apply only on screens 720px wide or narrower.
- **`grid-template-columns: 1fr`** One column: things stack on top of each other.
- **`prefers-reduced-motion`** Respects users whose devices ask for less animation.

- [ ] Mark exercise 12 as done

Phase 4 Exercises 13–15

## JavaScript foundations

Set up the app’s state, find the page elements, and write small helpers the rest of the code relies on.

Builds

`app.js` sections 1–3

Checkpoint

In the DevTools console, `API_URL`, `commentList` and `appendHighlighted()` all work.

Exercise 13

### Settings and app state

app.js JavaScript

#### Problem

Start `app.js` with a header comment listing its nine sections. Then add:

- constants: `API_URL` (the comments endpoint), `PAGE_SIZE` (12), `SERVER_MAX_ID` (500)
- state variables: `comments` (empty array), `visibleCount` (starts at `PAGE_SIZE`), `editingId` (`null`), `nextLocalId` (501) and `toastTimer` (`null`)
- `AVATAR_COLORS`: an array of six hex colors

#### Why it matters

The `comments` array is the app’s notepad. JSONPlaceholder doesn’t save changes, so every add, edit and delete is written here, and the screen is always drawn from it.

Check it: open the page, press F12 → Console, and type each line

```
API_URL
nextLocalId
comments
```

Expected output

```
'https://jsonplaceholder.typicode.com/comments'
501
[]
```

Hint

- Use `const` for values that never get replaced and `let` for values that change.
- `nextLocalId` can be written as `SERVER_MAX_ID + 1`, so it updates if the limit changes.

Solution and explanation

app.js, lines 1–33

```
/* =========================================================
   Feedback Desk – app.js
   Uses the JSONPlaceholder /comments endpoint.

   Sections:
   1. Settings and app state
   2. DOM references
   3. Helper functions
   4. API functions (GET, POST, PUT, DELETE)
   5. Rendering (list, filter dropdown, details)
   6. Search and filter
   7. Form: validation, add and edit
   8. Event listeners
   9. Start the app
   ========================================================= */

/* ---------- 1. Settings and app state ---------- */

const API_URL = "https://jsonplaceholder.typicode.com/comments";
const PAGE_SIZE = 12;       // how many comments to show at a time
const SERVER_MAX_ID = 500;  // JSONPlaceholder has comments 1 to 500

// The app's local copy of the data. All changes happen here,
// because JSONPlaceholder does not really save POST/PUT/DELETE.
let comments = [];
let visibleCount = PAGE_SIZE;
let editingId = null;    // id of the comment being edited, or null when adding
let nextLocalId = SERVER_MAX_ID + 1;
let toastTimer = null;

// Colors for the avatar circles (picked by post number)
const AVATAR_COLORS = ["#1d3557", "#2a9d8f", "#8e5572", "#d17a22", "#3d5a80", "#5c7a29"];
```

#### Explanation

- **`API_URL`** Written once, used by every request. If the address changes, you change one line.
- **`SERVER_MAX_ID = 500`** The server has comments 1 to 500. Any higher id is one we created.
- **`editingId = null`** `null` means the form is adding; a number means it’s editing that comment.
- **`const` vs `let`** `comments` is `let` because Exercise 16 replaces the whole array.

- [ ] Mark exercise 13 as done

Exercise 14

### DOM references

app.js JavaScript

#### Problem

Below the settings, find every element the app needs with `document.getElementById` and save each in a `const`: the search and filter controls, result count, loading and error boxes, retry button, comment list, empty state and Show more button; the form section, heading, form, four inputs, character counter, submit and cancel buttons; the dialog and its two buttons; and the toast.

#### Why it matters

Finding an element once and saving it is like saving a number in your phone’s contacts: you don’t search the whole page every time you need it.

Check it: refresh, then in the Console type

```
commentList
[searchInput, form, toast, detailsDialog].includes(null)
```

Expected output

```
<ol id="comment-list" class="comment-list"></ol>
false
```

Hint

- Pattern: `const searchInput = document.getElementById("search-input");`.
- Name each variable after what it is, in camelCase: `commentList`, `submitBtn`.
- Each `id` must match `index.html` exactly, including dashes.

Solution and explanation

app.js, lines 34–63

```
/* ---------- 2. DOM references ---------- */

const searchInput = document.getElementById("search-input");
const postFilter = document.getElementById("post-filter");
const resultCount = document.getElementById("result-count");
const loadingBox = document.getElementById("loading");
const errorBox = document.getElementById("error-box");
const errorMessage = document.getElementById("error-message");
const retryBtn = document.getElementById("retry-btn");
const commentList = document.getElementById("comment-list");
const emptyState = document.getElementById("empty-state");
const showMoreBtn = document.getElementById("show-more-btn");

const formSection = document.getElementById("comment-form-section");
const formHeading = document.getElementById("form-heading");
const form = document.getElementById("comment-form");
const postIdInput = document.getElementById("post-id");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const bodyInput = document.getElementById("body");
const charCount = document.getElementById("char-count");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

const detailsDialog = document.getElementById("details-dialog");
const detailsCloseBtn = document.getElementById("details-close-btn");
const detailsEditBtn = document.getElementById("details-edit-btn");

const toast = document.getElementById("toast");
```

#### Explanation

- **Why `const`** The variable always points to the same element, even when the element’s content changes.
- **A typo here** `getElementById` returns `null`, and the console later says “Cannot read properties of null”.

- [ ] Mark exercise 14 as done

Exercise 15

### Helper functions

app.js JavaScript Accessibility

#### Problem

Add small helpers:

- `showToast(message, isError = false)`: shows the message, adds the red style if `isError`, and hides it after 3.5 seconds
- `showLoading(isLoading)`, `showError(message)` and `hideError()`
- `findCommentById(id)` and `isLocalComment(id)` (true for ids above 500)
- `appendHighlighted(element, text, searchTerm)`: adds the text to the element, wrapping every match of the search term (ignoring capitals) in `<mark>`

#### Why it matters

Small, named functions keep the rest of the code readable, which the brief lists under code quality. `appendHighlighted` also protects the page: it never uses `innerHTML` with user text.

Check it: refresh, then in the Console type

```
const p = document.createElement("p");
appendHighlighted(p, "Dolor sit amet, dolor", "dolor");
p.innerHTML
isLocalComment(501)
showToast("Hello from the console")
```

Expected output

```
'<mark>Dolor</mark> sit amet, <mark>dolor</mark>'
true
undefined   ← and a toast appears at the bottom for 3.5 seconds
```

Hint

- `setTimeout(() => { ... }, 3500)` runs code after 3.5 seconds; `clearTimeout` cancels an older timer.
- `comments.find((comment) => comment.id === id)` returns the first match, or `undefined`.
- For highlighting: lowercase both strings, then loop with `indexOf(term, start)` until it returns `-1`.
- `element.append("text")` adds plain text; `document.createElement("mark")` makes the highlight.

Solution and explanation

app.js, lines 64–130

```
/* ---------- 3. Helper functions ---------- */

// Shows a short message at the bottom of the screen
function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("is-error", isError);
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3500);
}

function showLoading(isLoading) {
  loadingBox.hidden = !isLoading;
}

function showError(message) {
  errorMessage.textContent = message;
  errorBox.hidden = false;
}

function hideError() {
  errorBox.hidden = true;
}

// Finds one comment in the local array by its id
function findCommentById(id) {
  return comments.find((comment) => comment.id === id);
}

// Comments created in this session have ids above 500
function isLocalComment(id) {
  return id > SERVER_MAX_ID;
}

// Adds text to an element and wraps search matches in <mark>.
// Uses textContent (not innerHTML) so user text can never inject HTML.
function appendHighlighted(element, text, searchTerm) {
  if (!searchTerm) {
    element.textContent = text;
    return;
  }

  const lowerText = text.toLowerCase();
  const lowerTerm = searchTerm.toLowerCase();
  let start = 0;
  let matchIndex = lowerText.indexOf(lowerTerm);

  while (matchIndex !== -1) {
    // Plain text before the match
    element.append(text.slice(start, matchIndex));

    // The match itself
    const mark = document.createElement("mark");
    mark.textContent = text.slice(matchIndex, matchIndex + searchTerm.length);
    element.append(mark);

    start = matchIndex + searchTerm.length;
    matchIndex = lowerText.indexOf(lowerTerm, start);
  }

  // Remaining text after the last match
  element.append(text.slice(start));
}
```

#### Explanation

- **`clearTimeout(toastTimer)`** If two messages come quickly, the second one isn’t hidden early by the first one’s timer.
- **The `while` loop** Adds the text before a match, the match in `<mark>`, then searches again from after the match.
- **`textContent`, not `innerHTML`** If someone types `<script>` into a comment, it shows as text instead of running as code.
- **Like a highlighter** Copy the normal words, and switch to the yellow pen every time you reach the search word.

- [ ] Mark exercise 15 as done

Phase 5 Exercise 16

## Talk to the API

Write the four functions that send GET, POST, PUT and DELETE requests, and start the app.

Builds

`app.js` sections 4 and 9

Checkpoint

Refreshing shows the red error box on purpose, and `createComment()` works from the console.

Exercise 16

### GET, POST, PUT and DELETE

app.js JavaScript API Error handling

#### Problem

Add four `async` functions:

- `fetchComments()`: show loading, hide errors, clear the list; **GET** `API_URL`; check `response.ok`; save the JSON into `comments`; then call `populatePostFilter()` and `renderComments()`. On any error, log it and show a friendly message. Always hide loading at the end.
- `createComment(commentData)`: **POST** the data as JSON, give the result your own id from `nextLocalId`, add it to the **start** of `comments`, and return it
- `updateComment(id, commentData)`: **PUT** the updated comment (only for server comments, ids 1–500), then replace it in `comments`
- `deleteComment(id)`: **DELETE** (only for server comments), then remove it from `comments`

Then add section 9 at the **very bottom** of the file: a comment line and `fetchComments();`.

#### Why it matters

This is the core requirement of the project: at least one GET and one write request, with `response.ok` checked and errors handled by `try`/`catch`. Think of the API as a practice kitchen: it says “Done!” to every new order but never cooks it, so the app writes each change on its own notepad.

Check it: refresh, then in the Console type

```
await createComment({ postId: 1, name: "Test comment", email: "me@example.com", body: "Hello from the console" })
comments.length
```

Expected output

```
GET failed: ReferenceError: populatePostFilter is not defined   ← red, on page load
{postId: 1, name: 'Test comment', email: 'me@example.com', body: 'Hello from the console', id: 501}
501
```

The red error box on the page is **expected**. The GET worked, but `fetchComments` then calls `populatePostFilter`, which you write next. Your `try`/`catch` caught it and showed a friendly message instead of crashing. That’s error handling doing its job.

Hint

- `const response = await fetch(url);` then `if (!response.ok) { throw new Error(...); }`.
- A write request needs options: `{ method: "POST", headers: { "Content-Type": "application/json; charset=UTF-8" }, body: JSON.stringify(data) }`.
- JSONPlaceholder answers every POST with id 501, so set `savedComment.id = nextLocalId; nextLocalId++;`.
- `{ id: id, ...commentData }` copies every field into a new object. `findIndex` finds where to put it; `filter` removes one item.
- `try { } catch (error) { } finally { }`: `finally` runs whether it worked or not.

Solution and explanation

app.js, lines 131–223

```
/* ---------- 4. API functions ---------- */

// GET: load all comments
async function fetchComments() {
  showLoading(true);
  hideError();
  commentList.innerHTML = "";
  resultCount.textContent = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`The server answered with status ${response.status}.`);
    }

    const data = await response.json();
    comments = data;

    populatePostFilter();
    renderComments();
  } catch (error) {
    console.error("GET failed:", error);
    showError("Comments could not be loaded. Check your internet connection, then try again.");
  } finally {
    showLoading(false);
  }
}

// POST: create a new comment
async function createComment(commentData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(commentData),
  });

  if (!response.ok) {
    throw new Error(`POST failed with status ${response.status}`);
  }

  const savedComment = await response.json();

  // JSONPlaceholder always returns id 501, so we give each
  // new comment its own id to keep them unique in our list.
  savedComment.id = nextLocalId;
  nextLocalId++;

  comments.unshift(savedComment); // newest comment goes first
  return savedComment;
}

// PUT: replace an existing comment
async function updateComment(id, commentData) {
  const updatedComment = { id: id, ...commentData };

  // Comments we created ourselves do not exist on the server,
  // so JSONPlaceholder would return an error. Update them locally only.
  if (!isLocalComment(id)) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify(updatedComment),
    });

    if (!response.ok) {
      throw new Error(`PUT failed with status ${response.status}`);
    }
  }

  // Replace the old comment in the local array
  const index = comments.findIndex((comment) => comment.id === id);
  if (index !== -1) {
    comments[index] = updatedComment;
  }

  return updatedComment;
}

// DELETE: remove a comment
async function deleteComment(id) {
  if (!isLocalComment(id)) {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (!response.ok) {
      throw new Error(`DELETE failed with status ${response.status}`);
    }
  }

  // Keep every comment except the deleted one
  comments = comments.filter((comment) => comment.id !== id);
}
```

app.js, lines 624–626 · at the very bottom of app.js

```
/* ---------- 9. Start the app ---------- */

fetchComments();
```

#### Explanation

- **`async` / `await`** `await` waits for the server without freezing the page, like waiting for your number at a fast-food counter.
- **`response.ok`** `fetch` only fails when there’s no connection. A 404 or 500 still counts as a response, so we check `ok` and `throw` ourselves.
- **`finally`** The spinner always disappears, whether the request worked or failed.
- **`JSON.stringify` / `response.json()`** One turns an object into JSON text to send; the other turns JSON text back into an object.
- **`unshift`** Adds the new comment to the start of the array, so it shows first.
- **Skipping PUT/DELETE for ids above 500** Those comments don’t exist on the server, so it would answer with an error. They’re updated locally only.
- **Section 9 stays last** From now on, every new section goes **above** the `9. Start the app` comment.

- [ ] Mark exercise 16 as done

Phase 6 Exercises 17–18

## Show and search the comments

Turn the `comments` array into elements on the page, then filter them by search text and post number.

Builds

`app.js` sections 5 and 6

Checkpoint

Refreshing shows “Showing 12 of 500 comments” and the first 12 comments.

Exercise 17

### Render the comments

app.js JavaScript Accessibility

#### Problem

Above section 9, add the rendering section:

- `populatePostFilter()`: collect each post number once, sort them, and add an option for each to the dropdown, keeping the current choice
- `createCommentItem(comment, searchTerm)`: build an `<li class="comment-item">` with `data-id`, an avatar (first letter of the email, colored by post), the title, post tag, email, a two-line body, and View/Edit/Delete buttons
- `createActionButton(label, action, comment)`: a button with `data-action`
- `renderComments()`: get the filtered comments, take the first `visibleCount`, clear the list, append an item for each, update the count, and show or hide the empty message and Show more button
- `openDetails(id)`: fill the dialog with one comment and call `showModal()`

#### Why it matters

Rendering is the brief’s DOM-manipulation requirement: creating elements from JSON data instead of typing them into the HTML.

Expected output after refreshing

```
GET failed: ReferenceError: getFilteredComments is not defined
```

Still the red box, but the message changed. That’s progress: the code got one function further. The next exercise fixes it.

Hint

- `document.createElement("li")` makes an element; `parent.append(child)` puts it on the page.
- `item.dataset.id = comment.id` writes `data-id="1"` on the element, so buttons know which comment they belong to.
- `array.slice(0, visibleCount)` takes the first 12, 24, 36…
- `element.hidden = true` hides it; `false` shows it.

Solution and explanation

app.js, lines 224–362

```
/* ---------- 5. Rendering ---------- */

// Fills the "Post" dropdown with every post number found in the data
function populatePostFilter() {
  const currentValue = postFilter.value;
  const postIds = [];

  for (const comment of comments) {
    if (!postIds.includes(comment.postId)) {
      postIds.push(comment.postId);
    }
  }
  postIds.sort((a, b) => a - b);

  postFilter.innerHTML = '<option value="all">All posts</option>';
  for (const postId of postIds) {
    const option = document.createElement("option");
    option.value = postId;
    option.textContent = `Post ${postId}`;
    postFilter.append(option);
  }

  // Keep the user's selection if it still exists
  if (postIds.includes(Number(currentValue))) {
    postFilter.value = currentValue;
  }
}

// Builds one <li> for a comment
function createCommentItem(comment, searchTerm) {
  const item = document.createElement("li");
  item.className = "comment-item";
  item.dataset.id = comment.id;
  if (isLocalComment(comment.id)) {
    item.classList.add("is-local");
  }

  // Avatar: first letter of the email, colored by post number
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = comment.email.charAt(0).toUpperCase();
  avatar.style.background = AVATAR_COLORS[comment.postId % AVATAR_COLORS.length];

  // Text content
  const content = document.createElement("article");
  content.className = "comment-content";

  const title = document.createElement("h3");
  title.className = "comment-title";
  appendHighlighted(title, comment.name, searchTerm);

  const meta = document.createElement("p");
  meta.className = "comment-meta";
  const postTag = document.createElement("span");
  postTag.className = "post-tag";
  postTag.textContent = `Post ${comment.postId}`;
  const email = document.createElement("span");
  appendHighlighted(email, comment.email, searchTerm);
  meta.append(postTag, email);

  if (isLocalComment(comment.id)) {
    const localTag = document.createElement("span");
    localTag.className = "local-tag";
    localTag.textContent = "Added by you";
    meta.append(localTag);
  }

  const body = document.createElement("p");
  body.className = "comment-body";
  appendHighlighted(body, comment.body, searchTerm);

  content.append(title, meta, body);

  // Action buttons
  const actions = document.createElement("div");
  actions.className = "comment-actions";
  actions.append(
    createActionButton("View", "view", comment),
    createActionButton("Edit", "edit", comment),
    createActionButton("Delete", "delete", comment)
  );

  item.append(avatar, content, actions);
  return item;
}

function createActionButton(label, action, comment) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "action-btn";
  if (action === "delete") {
    button.classList.add("danger");
  }
  button.dataset.action = action;
  button.textContent = label;
  button.setAttribute("aria-label", `${label} comment “${comment.name}”`);
  return button;
}

// Draws the list based on the current search, filter and page size
function renderComments() {
  const searchTerm = searchInput.value.trim();
  const filtered = getFilteredComments();
  const toShow = filtered.slice(0, visibleCount);

  commentList.innerHTML = "";
  for (const comment of toShow) {
    commentList.append(createCommentItem(comment, searchTerm));
  }

  // Result count
  if (filtered.length === 0) {
    resultCount.textContent = "0 comments found";
  } else {
    resultCount.textContent = `Showing ${toShow.length} of ${filtered.length} comments`;
  }

  emptyState.hidden = filtered.length !== 0;
  showMoreBtn.hidden = toShow.length >= filtered.length;
}

// Opens the details dialog for one comment
function openDetails(id) {
  const comment = findCommentById(id);
  if (!comment) return;

  document.getElementById("details-meta").textContent =
    isLocalComment(id) ? "Added by you in this session" : "From JSONPlaceholder";
  document.getElementById("details-title").textContent = comment.name;
  document.getElementById("details-id").textContent = comment.id;
  document.getElementById("details-post").textContent = comment.postId;
  document.getElementById("details-email").textContent = comment.email;
  document.getElementById("details-body").textContent = comment.body;

  detailsEditBtn.dataset.id = id;
  detailsDialog.showModal();
}
```

#### Explanation

- **Building, not typing** Every comment row is created by code from the data, which is why it’s called dynamic display.
- **`dataset`** Stores the comment’s id and the button’s action on the elements themselves.
- **`postId % AVATAR_COLORS.length`** `%` gives the remainder, picking one of 6 colors; comments on the same post share a color.
- **`commentList.innerHTML = ""`** Safe here: it clears the list, and no user text is involved.

- [ ] Mark exercise 17 as done

Exercise 18

### Search and filter

app.js JavaScript

#### Problem

Above section 9, add:

- `getFilteredComments()`: return only the comments that match the selected post (or all posts) **and** contain the search text in their title, email or body, ignoring capitals
- `handleFilterChange()`: reset `visibleCount` to `PAGE_SIZE` and call `renderComments()`

#### Why it matters

This is the brief’s search-or-filter requirement, and it uses both: free-text search and a dropdown filter, combined.

Check it: refresh, then in the Console type

```
getFilteredComments().length
searchInput.value = "dolor"; getFilteredComments().length
postFilter.value = "3"; getFilteredComments().length
```

#### Expected result

Checkpoint: the comments appear. The console checks give 500, then 359, then 4 (comments on Post 3 that contain “dolor”). Buttons and the search box don’t respond yet; that’s Exercise 21.

Checkpoint: the comments appear. The console checks give 500, then 359, then 4 (comments on Post 3 that contain “dolor”). Buttons and the search box don’t respond yet; that’s Exercise 21.

Hint

- `comments.filter((comment) => ...)` keeps the items where the arrow function returns `true`.
- `text.toLowerCase().includes(term)` checks if one string contains another.
- The dropdown’s value is text, so compare with `Number(selectedPost)`.
- An empty search should match everything: start with `term === "" || ...`.

Solution and explanation

app.js, lines 363–387

```
/* ---------- 6. Search and filter ---------- */

function getFilteredComments() {
  const term = searchInput.value.trim().toLowerCase();
  const selectedPost = postFilter.value;

  return comments.filter((comment) => {
    const matchesPost = selectedPost === "all" || comment.postId === Number(selectedPost);

    const matchesSearch =
      term === "" ||
      comment.name.toLowerCase().includes(term) ||
      comment.email.toLowerCase().includes(term) ||
      comment.body.toLowerCase().includes(term);

    return matchesPost && matchesSearch;
  });
}

// Called whenever the search text or post filter changes
function handleFilterChange() {
  visibleCount = PAGE_SIZE; // start again from the first page
  renderComments();
}
```

#### Explanation

- **`trim().toLowerCase()`** Ignores extra spaces and capitals, so “ Dolor” finds “dolor”.
- **`matchesPost && matchesSearch`** A comment must pass both tests to be shown.
- **Reset to page one** A new search starts from the first 12 results.

- [ ] Mark exercise 18 as done

Phase 7 Exercises 19–21

## The form and user actions

Validate the form, add editing, saving and deleting, then connect everything with event listeners.

Builds

`app.js` sections 7 and 8

Checkpoint

All nine final tests pass: search, filter, view, validation, add, edit, delete, Show more and phone view.

Exercise 19

### Validate the form

app.js JavaScript Validation

#### Problem

Above section 9, add:

- `EMAIL_PATTERN`: a regular expression for a simple email check
- `validateForm()`: return an object of error messages. Post number: required, a whole number from 1 to 100. Title: required, at least 3 characters. Email: required and matching the pattern. Comment: required, at least 10 characters. An empty object means valid.
- `showFieldErrors(errors)`: for each of the four fields, write its message (or nothing) into its `-error` paragraph, toggle `has-error`, and set `aria-invalid`
- `getFormData()`: return the four values, trimmed, with `postId` as a number
- `updateCharCount()`: show “X / 500”

#### Why it matters

The brief requires validating input and showing clear feedback. Returning an object of messages keeps the checking separate from the showing, so each function does one job.

Check it: refresh, then in the Console type

```
nameInput.value = "Hi"; emailInput.value = "juan@";
validateForm()
```

Expected output

```
{post-id: 'Enter a post number.', name: 'Title must be at least 3 characters.', email: 'Enter an email like name@example.com.', body: 'Write your comment.'}
```

Hint

- A simple email pattern: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` means “text, @, text, a dot, text”.
- `Number.isInteger(5)` is `true`; `Number.isInteger(2.5)` is `false`.
- Keys with dashes need quotes: `errors["post-id"] = "..."`.
- `classList.toggle("has-error", condition)` adds the class when the condition is true and removes it when false.

Solution and explanation

app.js, lines 388–456

```
/* ---------- 7. Form: validation, add and edit ---------- */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Checks every field. Returns an object like { name: "message" }.
// An empty object means the form is valid.
function validateForm() {
  const errors = {};
  const postId = Number(postIdInput.value);
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const body = bodyInput.value.trim();

  if (postIdInput.value === "") {
    errors["post-id"] = "Enter a post number.";
  } else if (!Number.isInteger(postId) || postId < 1 || postId > 100) {
    errors["post-id"] = "Post number must be a whole number from 1 to 100.";
  }

  if (name === "") {
    errors.name = "Enter a title for your comment.";
  } else if (name.length < 3) {
    errors.name = "Title must be at least 3 characters.";
  }

  if (email === "") {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter an email like name@example.com.";
  }

  if (body === "") {
    errors.body = "Write your comment.";
  } else if (body.length < 10) {
    errors.body = "Comment must be at least 10 characters.";
  }

  return errors;
}

// Shows or clears the error message under each field
function showFieldErrors(errors) {
  const fieldIds = ["post-id", "name", "email", "body"];

  for (const fieldId of fieldIds) {
    const input = document.getElementById(fieldId);
    const errorText = document.getElementById(`${fieldId}-error`);
    const message = errors[fieldId] || "";

    errorText.textContent = message;
    input.closest(".field").classList.toggle("has-error", message !== "");
    input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
  }
}

// Reads the form into a plain object
function getFormData() {
  return {
    postId: Number(postIdInput.value),
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    body: bodyInput.value.trim(),
  };
}

function updateCharCount() {
  charCount.textContent = `${bodyInput.value.length} / 500`;
}
```

#### Explanation

- **The `errors` object** Empty means valid; each failed rule adds one message under the field’s id.
- **`EMAIL_PATTERN.test(email)`** Returns `true` for a match. The `!` flips it, so the error is added when it doesn’t match.
- **`errors[fieldId] || ""`** The message if there is one, otherwise an empty string, which clears old errors.
- **`aria-invalid`** Tells screen readers which fields have problems.

- [ ] Mark exercise 19 as done

Exercise 20

### Edit, submit and delete

app.js JavaScript API Error handling

#### Problem

Above section 9, add:

- `startEditing(id)`: remember the id, fill the form with that comment, change the heading to “Edit comment #id” and the button to **Save changes**, show Cancel, add `is-editing`, and scroll to the form
- `resetForm()`: undo all of that
- `handleFormSubmit(event)`: stop the page reload, validate (focus the first bad field and stop if there are errors), disable the button, then call `updateComment` or `createComment`, show a toast, reset and re-render. On failure, show a red toast. Always re-enable the button.
- `handleDelete(id, button)`: ask with `confirm()`, then call `deleteComment`, re-render and show a toast

#### Why it matters

These connect the form to the API functions from Exercise 16, completing create, update and delete.

Hint

- `event.preventDefault()` stops a form from reloading the page.
- `Object.keys(errors).length > 0` checks if the errors object has anything in it.
- Disable the button while saving: `submitBtn.disabled = true;`, so it can’t be clicked twice.
- `confirm("Delete…?")` returns `true` for OK and `false` for Cancel.

Solution and explanation

app.js, lines 457–562

```
// Switches the form into edit mode and fills it with a comment's data
function startEditing(id) {
  const comment = findCommentById(id);
  if (!comment) return;

  editingId = id;
  postIdInput.value = comment.postId;
  nameInput.value = comment.name;
  emailInput.value = comment.email;
  bodyInput.value = comment.body;
  updateCharCount();
  showFieldErrors({});

  formHeading.textContent = `Edit comment #${id}`;
  submitBtn.textContent = "Save changes";
  cancelEditBtn.hidden = false;
  formSection.classList.add("is-editing");

  formSection.scrollIntoView();
  nameInput.focus({ preventScroll: true });
}

// Puts the form back into "add" mode
function resetForm() {
  editingId = null;
  form.reset();
  updateCharCount();
  showFieldErrors({});

  formHeading.textContent = "Add a comment";
  submitBtn.textContent = "Add comment";
  cancelEditBtn.hidden = true;
  formSection.classList.remove("is-editing");
}

// Runs when the form is submitted (Add comment or Save changes)
async function handleFormSubmit(event) {
  event.preventDefault(); // stop the page from reloading

  const errors = validateForm();
  showFieldErrors(errors);

  if (Object.keys(errors).length > 0) {
    // Move focus to the first field with a problem
    const firstErrorId = Object.keys(errors)[0];
    document.getElementById(firstErrorId).focus();
    return;
  }

  const commentData = getFormData();
  const isEditing = editingId !== null;

  submitBtn.disabled = true;
  submitBtn.textContent = isEditing ? "Saving…" : "Adding…";

  try {
    if (isEditing) {
      await updateComment(editingId, commentData);
      showToast("Comment updated.");
    } else {
      await createComment(commentData);
      showToast("Comment added. It appears at the top of the list.");
    }

    resetForm();
    populatePostFilter();
    renderComments();
  } catch (error) {
    console.error("Save failed:", error);
    showToast("The comment could not be saved. Check your connection and try again.", true);
  } finally {
    submitBtn.disabled = false;
    // Restore the button label (it may still say "Adding…" after an error)
    submitBtn.textContent = editingId !== null ? "Save changes" : "Add comment";
  }
}

// Asks for confirmation, then deletes a comment
async function handleDelete(id, button) {
  const comment = findCommentById(id);
  if (!comment) return;

  const confirmed = confirm(`Delete the comment “${comment.name}”?`);
  if (!confirmed) return;

  button.disabled = true;
  button.textContent = "Deleting…";

  try {
    await deleteComment(id);

    if (editingId === id) {
      resetForm(); // the comment being edited is gone
    }

    populatePostFilter();
    renderComments();
    showToast("Comment deleted.");
  } catch (error) {
    console.error("Delete failed:", error);
    button.disabled = false;
    button.textContent = "Delete";
    showToast("The comment could not be deleted. Try again.", true);
  }
}
```

#### Explanation

- **`preventDefault()`** Without it, submitting reloads the page and everything is lost.
- **Validate first** Nothing is sent until the input passes every rule.
- **`try` / `catch` / `finally`** Cooking with a plan B: try the dish; if it burns, apologize; whatever happens, turn off the stove (re-enable the button).
- **If you delete the comment you’re editing** `resetForm()` clears the form so you can’t save a comment that’s gone.

- [ ] Mark exercise 20 as done

Exercise 21

### Event listeners: connect everything

app.js JavaScript Best practice

#### Problem

Above section 9, add the listeners:

- search box `input` and post dropdown `change` → `handleFilterChange`
- Try again → `fetchComments`; Show more → add `PAGE_SIZE` to `visibleCount` and re-render
- **one** click listener on `commentList` that finds the clicked `.action-btn`, reads the comment’s id and the button’s action, and calls `openDetails`, `startEditing` or `handleDelete`
- form `submit` → `handleFormSubmit`; Cancel → `resetForm`; textarea `input` → `updateCharCount`
- clear a field’s error as soon as it becomes valid
- dialog Close and Edit buttons, and close the dialog when its backdrop is clicked

#### Why it matters

Until now, nothing responded to clicks or typing. Event listeners are the brief’s “respond to user actions” requirement, and they’re the last piece.

#### Expected result

Final checkpoint: a new comment added at the top with “Added by you” and a confirmation message.

Final checkpoint: a new comment added at the top with “Added by you” and a confirmation message.

**Final test list.** 1. Search “dolor”: matches highlighted. 2. Pick a post. 3. View a comment. 4. Submit the empty form: errors appear. 5. Add a valid comment. 6. Edit and save. 7. Delete. 8. Show more. 9. Phone view with Ctrl+Shift+M.

Hint

- Syntax: `element.addEventListener("click", functionName);`.
- Event delegation: `event.target.closest(".action-btn")` finds the button even if you clicked text inside it, and returns `null` for clicks elsewhere.
- `button.closest(".comment-item").dataset.id` reads the id from the row; wrap it in `Number()`.
- A click on the dialog’s backdrop has `event.target === detailsDialog`.

Solution and explanation

app.js, lines 563–623

```
/* ---------- 8. Event listeners ---------- */

searchInput.addEventListener("input", handleFilterChange);
postFilter.addEventListener("change", handleFilterChange);
retryBtn.addEventListener("click", fetchComments);

showMoreBtn.addEventListener("click", () => {
  visibleCount += PAGE_SIZE;
  renderComments();
});

// One listener for all View / Edit / Delete buttons (event delegation)
commentList.addEventListener("click", (event) => {
  const button = event.target.closest(".action-btn");
  if (!button) return;

  const id = Number(button.closest(".comment-item").dataset.id);
  const action = button.dataset.action;

  if (action === "view") {
    openDetails(id);
  } else if (action === "edit") {
    startEditing(id);
  } else if (action === "delete") {
    handleDelete(id, button);
  }
});

form.addEventListener("submit", handleFormSubmit);
cancelEditBtn.addEventListener("click", resetForm);
bodyInput.addEventListener("input", updateCharCount);

// Clear a field's error as soon as the user fixes it
form.addEventListener("input", (event) => {
  const field = event.target.closest(".field");
  if (field && field.classList.contains("has-error")) {
    const errors = validateForm();
    const fieldId = event.target.id;
    if (!errors[fieldId]) {
      document.getElementById(`${fieldId}-error`).textContent = "";
      field.classList.remove("has-error");
      event.target.setAttribute("aria-invalid", "false");
    }
  }
});

detailsCloseBtn.addEventListener("click", () => detailsDialog.close());

detailsEditBtn.addEventListener("click", () => {
  const id = Number(detailsEditBtn.dataset.id);
  detailsDialog.close();
  startEditing(id);
});

// Close the dialog when clicking the dark backdrop
detailsDialog.addEventListener("click", (event) => {
  if (event.target === detailsDialog) {
    detailsDialog.close();
  }
});
```

#### Explanation

- **`input` vs `change`** `input` fires on every keystroke (live search); `change` fires when a new option is picked.
- **Event delegation** Like a receptionist: one listener on the list handles every button, including buttons added later.
- **`closest()`** Walks up from the clicked element until it finds a match.
- **Done** Your three files now match the finished project line for line.

- [ ] Mark exercise 21 as done

## You’ve built Feedback Desk

Run the final test list once more, then practice explaining out loud: where the GET happens, why `response.ok` is checked, why new comments get ids 501, 502 and so on, and why changes disappear on reload.