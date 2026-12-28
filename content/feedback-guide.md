Feedback Desk guide

<!--
  Code blocks are filled in from the real project files in content/feedback-desk/.
  {{code path a-b}}          lines a to b of a file, captioned "path, lines a–b"
  {{code path a-b | note}}   the same, with a note after the caption
  {{file path}}              the whole file
  To update the guide for new code, replace the files and check the line ranges.
-->

# Build Feedback Desk, one exercise at a time

21 short exercises in 7 phases. Each one adds a working piece, and after Exercise 21 your files match the finished project line for line: {{total-lines}} lines in `index.html`, six CSS files and five JavaScript files that fetch, show, search, add, edit and delete comments from JSONPlaceholder.

1. **Try it first**  
   Read the problem and write the code yourself.
2. **Stuck? Open the hint**  
   Hints point the way without giving the answer.
3. **Check, then compare**  
   Run the check in the browser, match the expected result, then open the solution.

## What you’ll build

```
PBDIT12_FinalProject/
├── index.html         # Phase 2: the page structure
├── css/               # Phase 3: the design, split by part of the page
│   ├── base.css       #   variables, base styles, buttons, form fields
│   ├── layout.css     #   header, intro, About, footer
│   ├── comments.css   #   toolbar, comment list, loading/error/empty
│   ├── form.css       #   add/edit form
│   ├── popups.css     #   details dialog, toast
│   └── responsive.css #   media queries (always last)
├── js/                # Phases 4–7: the behavior, split by job
│   ├── setup.js       #   settings, state, page elements, helpers (first)
│   ├── api.js         #   GET, POST, PUT, DELETE
│   ├── render.js      #   drawing the list, search and filter
│   ├── form.js        #   validation, add and edit
│   └── main.js        #   delete, event listeners, start (last)
└── images/
    └── logo.svg       # Phase 1
```

Your progress is saved in this browser. Requirements: Chrome or Edge, VS Code (the Live Server extension is handy), and an internet connection. Solution line numbers match the finished files. Keep DevTools open (F12 → Console) while you work.

Phase 1 Exercise 1

## Set up the project

Create the project folder, the empty files and the logo.

Builds

`PBDIT12_FinalProject/` with empty files

Checkpoint

The folder matches the structure below and `images/logo.svg` opens as a small speech-bubble icon.

Exercise 1

### Create the folder and files

project folder Best practice

#### Problem

Create a folder named `PBDIT12_FinalProject`. Inside it, create:

- `index.html`
- a `css/` folder with six empty files: `base.css`, `layout.css`, `comments.css`, `form.css`, `popups.css` and `responsive.css`
- a `js/` folder with five empty files: `setup.js`, `api.js`, `render.js`, `form.js` and `main.js`
- an `images/` folder with `logo.svg`, the speech-bubble logo

#### Why it matters

The brief asks for external HTML, CSS and JavaScript files in a folder with an exact name. Splitting the CSS and JavaScript into small files, one per part of the app, is what lets three people work at the same time without overwriting each other: one styles the form while another writes the API code.

Expected result

```
PBDIT12_FinalProject/
├── index.html
├── css/
│   ├── base.css
│   ├── layout.css
│   ├── comments.css
│   ├── form.css
│   ├── popups.css
│   └── responsive.css
├── js/
│   ├── setup.js
│   ├── api.js
│   ├── render.js
│   ├── form.js
│   └── main.js
└── images/
    └── logo.svg
```

Hint

- In VS Code: **File → Open Folder**, then use the **New File** and **New Folder** buttons in the Explorer.
- Typing `css/base.css` in the New File box creates the folder and the file in one step.
- An SVG is just text, so you can type it into `logo.svg` like any other file.
- Confirm the folder name with your instructor. The brief says `PBDIT12_FinalProject` on one page and `PBDIT11_FinalProject` on the checklist.

Solution and explanation

{{file images/logo.svg}}

#### Explanation

- **Three languages, three folders** `index.html` is the skeleton (what’s on the page), `css/` the paint (how it looks), `js/` the electricity (what it does).
- **Small files, one job each** Like the chapters of a book: when something on the form looks wrong, you open `form.css`, not a 674-line file.
- **Empty files are fine** The page links to all of them from the start. An empty CSS or JS file loads without errors, and you fill each one in during its phase.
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
- links to the six stylesheets, in this order: `base`, `layout`, `comments`, `form`, `popups`, `responsive`

Then open the `<body>` tag. Don’t close it yet.

#### Why it matters

The head isn’t shown on the page, but it controls a lot: the viewport tag is the first requirement of responsive design, and the stylesheet links are what connect all of Phase 3.

#### Expected result

Open `index.html` in Chrome. The page is blank, and the browser tab shows **Feedback Desk – Comment Viewer** with the logo icon.

Hint

- The viewport tag is `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Two fonts in one link: `https://fonts.googleapis.com/css2?family=First+Font:wght@500;700&family=Second+Font:wght@400&display=swap`.
- Each stylesheet gets its own link, with the folder in the path: `<link rel="stylesheet" href="css/base.css">`.
- `responsive.css` must be the last one.

Solution and explanation

{{code index.html 1-19}}

#### Explanation

- **`<!DOCTYPE html>`** Tells the browser to use modern HTML5 rules.
- **Viewport tag** Without it, phones show a tiny zoomed-out desktop page. With it, the page fits the screen width.
- **`preconnect`** Starts connecting to Google’s font servers early, so the fonts load a little faster.
- **`display=swap`** Shows text in a fallback font right away, then swaps in the real font when it arrives.
- **Stylesheet order** When two rules are equally specific, the one loaded later wins. `base.css` comes first because everything uses its variables; `responsive.css` comes last so its phone rules can override the others.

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

{{code index.html 21-38}}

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

- Use exactly these `id`s: the JavaScript files look for them by name, and one typo breaks it.
- The `hidden` attribute hides an element until JavaScript shows it.
- Connect each label to its input with `for` and `id`: `<label for="search-input">`.
- `aria-live="polite"` on the result count makes screen readers announce changes; `role="alert"` does the same, urgently, for the error box.

Solution and explanation

{{code index.html 40-85}}

#### Explanation

- **`<ol id="comment-list"></ol>`** Starts empty. Every comment is added here by `js/render.js`.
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

{{code index.html 87-135}}

#### Explanation

- **`novalidate`** Without it, the browser shows its own popup before your JavaScript can run.
- **`id="post-id-error"`** Empty at first. JavaScript writes the error message here.
- **`maxlength="500"`** Stops typing at 500 characters; the counter shows how many are used.
- **`hidden` Cancel button** Only appears while editing an existing comment.
- **About text** States the simulated-persistence limitation in plain words, for users and for the panel.

- [ ] Mark exercise 5 as done

Exercise 6

### The details popup, toast, footer and scripts

index.html HTML Accessibility

#### Problem

Finish the page with:

- a `<dialog id="details-dialog">` showing one comment: a meta line (`id="details-meta"`), a title (`id="details-title"`), a description list with Comment ID, Post number and Email (`details-id`, `details-post`, `details-email`), the body (`id="details-body"`) and **Edit** and **Close** buttons (`details-edit-btn`, `details-close-btn`)
- a hidden toast message `<div id="toast" role="status">`
- a `<footer>` with the project name
- the five scripts as the last thing before `</body></html>`, in this order: `setup`, `api`, `render`, `form`, `main`

#### Why it matters

This is the “view more information about a record” requirement. `<dialog>` is a built-in HTML popup, so you don’t need a library to make one.

#### Expected result

Checkpoint: HTML only. Black text, blue links, default form boxes. That’s correct: the CSS files are still empty.

Hint

- A description list pairs labels and values: `<dl><div><dt>Email</dt><dd id="details-email"></dd></div></dl>`.
- Each script gets its own tag: `<script src="js/setup.js"></script>`.
- The scripts go at the very end so every element already exists when the JavaScript looks for it.

Solution and explanation

{{code index.html 137-175}}

#### Explanation

- **`<dialog>`** Stays hidden until JavaScript calls `showModal()`. The browser handles the dark backdrop and the Escape key.
- **`role="status"`** Screen readers announce toast messages like “Comment added.”
- **Scripts at the end** If they were in the head, `document.getElementById` would run before the elements exist and return `null`.
- **Script order** All five files share one set of variables, like five pages of one notebook. `setup.js` goes first because it creates the variables and helpers the others use. `main.js` goes last because it runs code straight away (adding listeners and loading the comments), so every function it calls must already be loaded.

- [ ] Mark exercise 6 as done

Phase 3 Exercises 7–12

## CSS: the design

Fill in the six files in `css/`. Save after each exercise and refresh to watch the page change.

Builds

`css/base.css`, `layout.css`, `comments.css`, `form.css`, `popups.css`, `responsive.css`

Checkpoint

The page has the navy header, the fonts, the toolbar and the form, and stacks into one column in phone view.

Exercise 7

### Variables, base styles, buttons and fields

css/base.css CSS Best practice

#### Problem

Write `css/base.css`:

- a header comment saying what the file holds
- color, font and radius **variables** on `:root` (`--bg`, `--surface`, `--ink`, `--muted`, `--line`, `--teal`, `--teal-dark`, `--highlight`, `--danger`, `--danger-bg`, `--font-head`, `--font-body`, `--radius-sm`, `--radius-lg`)
- `box-sizing: border-box` on every element, and base styles for `body`, headings, links and `code`
- a `.wrap` class that centers content at a maximum of 960px
- `.visually-hidden`, `:focus-visible`, and button classes `.btn`, `.btn-primary` and `.btn-ghost`
- the shared form-field styles (`.field`, its label, and its inputs, selects and textareas, with a teal border on focus). The search toolbar and the form both use them, so they live here.

#### Why it matters

Variables are your paint palette: choose `--ink` once, then use `var(--ink)` everywhere, in all six files. To change the app’s main color, you change one line.

Hint

- Variables are defined like `--ink: #1d3557;` and used like `color: var(--ink);`.
- `*, *::before, *::after { box-sizing: border-box; }` makes widths include padding and borders.
- `scroll-padding-top: 80px` on `html` stops nav links from hiding headings under the sticky header.
- Styles used by more than one part of the page belong in `base.css`.

Solution and explanation

{{file css/base.css}}

#### Explanation

- **`:root`** The top of the page. Variables here can be used anywhere, in any CSS file loaded after this one.
- **`box-sizing: border-box`** The box-model fix: a 200px box stays 200px even with padding.
- **`.wrap`** `max-width: 960px` plus `margin: 0 auto` centers the content with room on the sides.
- **`:focus-visible`** A teal outline for keyboard users, so they can see where they are.
- **Shared fields** Written once here, used by the search box in `comments.css` and the form in `form.css`.

- [ ] Mark exercise 7 as done

Exercise 8

### The page frame: header, intro, About and footer

css/layout.css CSS Responsive

#### Problem

Write `css/layout.css`. Style the header so it **sticks** to the top while scrolling, with the logo on the left and the menu on the right. Style the nav links and the intro heading, which should grow with the screen but stay between 2rem and 3.1rem. Then style the About section and the navy footer.

#### Why it matters

This is your first **Flexbox** layout, one of the techniques the brief asks for. Everything that frames the page, top to bottom, lives in this one file.

Hint

- `position: sticky; top: 0;` keeps an element at the top once you scroll to it.
- `display: flex; justify-content: space-between;` pushes the first and last children to opposite edges.
- `clamp(min, preferred, max)`: try `clamp(2rem, 5vw, 3.1rem)`.

Solution and explanation

{{file css/layout.css}}

#### Explanation

- **`position: sticky`** Scrolls normally until it reaches the top, then stays there.
- **Flexbox** `display: flex` puts children in a row; `align-items: center` lines them up vertically.
- **`clamp()`** A font size that adapts to the screen without media queries.
- **Header and footer together** They share the navy `--ink` background and frame the content between them.

- [ ] Mark exercise 8 as done

Exercise 9

### The toolbar and comment list

css/comments.css CSS Responsive

#### Problem

Start `css/comments.css`. Use **CSS Grid** for the toolbar (search box takes the free space, dropdown is 220px) and for each comment row (48px avatar, flexible text, buttons). Also:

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

{{code css/comments.css 1-150}}

#### Explanation

- **`grid-template-columns: 48px 1fr auto`** Avatar, text, buttons: three columns that line up in every row.
- **`min-width: 0`** Lets long emails wrap inside the grid instead of pushing the layout wider.
- **`box-shadow: inset 4px 0 0`** A colored bar inside the left edge, without changing the row’s size.
- **`mark` gradient** Yellow only in the middle band of the line, like a real highlighter pen.

- [ ] Mark exercise 9 as done

Exercise 10

### Loading, error and empty states, plus the form

css/comments.css · css/form.css CSS Validation

#### Problem

At the end of `css/comments.css`, style:

- the loading and error boxes (`.state-box`, `.state-error`), making sure `[hidden]` boxes really disappear
- a spinning circle (`.spinner`) using `@keyframes`
- the dashed empty-state box

Then write `css/form.css`:

- the form section, with a teal glow when it has the class `is-editing`
- a two-column form grid (180px and the rest), red borders on `.field.has-error` inputs, and red `.field-error` text
- the character counter and the button row

#### Why it matters

These styles are what users see while waiting, when something fails, and when they make a mistake. Clear states are part of good error handling, not just decoration.

Hint

- `display: flex` overrides the `hidden` attribute, so add `.state-box[hidden] { display: none; }`.
- A spinner is a circle with one colored side: `border-top-color: var(--teal);` plus `animation: spin 0.8s linear infinite;`.
- Give `.field-error` a `min-height` so the form doesn’t jump when a message appears.
- The basic field look is already in `base.css`. `form.css` only adds what’s special to the form.

Solution and explanation

{{code css/comments.css 152-202}}

{{file css/form.css}}

#### Explanation

- **`.state-box[hidden]`** Fixes a common bug: CSS `display` beats the `hidden` attribute unless you handle it.
- **`@keyframes spin`** Rotates the circle to 360°, forever.
- **`.field.has-error input`** JavaScript adds `has-error` to a field; CSS turns its border red.
- **`.form-section.is-editing`** A visual cue that you’re changing an existing comment, not adding one.

- [ ] Mark exercise 10 as done

Exercise 11

### The details popup and toast

css/popups.css CSS

#### Problem

Write `css/popups.css`. Style the details `<dialog>` (max 560px wide, with a darkened backdrop), its description list and buttons, and the toast message pinned to the bottom center of the screen (red when it has `is-error`).

#### Why it matters

These are the two things that appear on top of the page. Keeping them together means one file to check when a popup looks wrong.

Hint

- The dark area behind a dialog is styled with `.details-dialog::backdrop`.
- Center a fixed element: `left: 50%; transform: translateX(-50%);`.
- Put the dialog’s padding on the `article` inside it, so clicks on the backdrop can be detected in Exercise 21.

Solution and explanation

{{file css/popups.css}}

#### Explanation

- **`::backdrop`** A built-in pseudo-element for the area behind an open dialog.
- **`position: fixed`** The toast stays at the bottom of the screen even while you scroll.
- **`width: min(560px, calc(100% - 2rem))`** 560px on desktop, but never wider than the screen on phones.

- [ ] Mark exercise 11 as done

Exercise 12

### Media queries: make it responsive

css/responsive.css CSS Responsive

#### Problem

Write `css/responsive.css` with three media queries:

- **720px and below:** toolbar and form become one column; comment rows become avatar + text, with the buttons moving under the text in a row
- **520px and below:** the header stacks vertically, and the dialog shows labels above values
- **Reduced motion:** turn off smooth scrolling and slow the spinner

#### Why it matters

This is the brief’s responsive design requirement. A media query is an “if” statement for CSS: “if the screen is this narrow, use these rules instead.”

#### Expected result

Checkpoint: fully styled. The list area is empty because the JavaScript files are still empty.

Hint

- Syntax: `@media (max-width: 720px) { .toolbar { grid-template-columns: 1fr; } }`.
- To move the buttons under the text: `.comment-actions { grid-column: 2; flex-direction: row; }`.
- These rules only work because `responsive.css` is linked last. Move its link higher and the phone layout breaks.
- Test with F12, then **Ctrl+Shift+M**, and pick a phone.

Solution and explanation

{{file css/responsive.css}}

#### Explanation

- **`max-width: 720px`** The rules inside apply only on screens 720px wide or narrower.
- **`grid-template-columns: 1fr`** One column: things stack on top of each other.
- **Linked last** A media query adds no extra specificity, so it wins only by coming later than the rule it replaces.
- **`prefers-reduced-motion`** Respects users whose devices ask for less animation.

- [ ] Mark exercise 12 as done

Phase 4 Exercises 13–15

## JavaScript foundations

Set up the app’s state, find the page elements, and write small helpers the rest of the code relies on. All of it goes in `js/setup.js`, the file that loads first.

Builds

`js/setup.js` sections 1–3

Checkpoint

In the DevTools console, `API_URL`, `commentList` and `appendHighlighted()` all work.

Exercise 13

### Settings and app state

js/setup.js JavaScript

#### Problem

Start `js/setup.js` with a header comment saying what the file holds and that it loads first. Then add:

- constants: `API_URL` (the comments endpoint), `PAGE_SIZE` (12), `SERVER_MAX_ID` (500)
- state variables: `comments` (empty array), `visibleCount` (starts at `PAGE_SIZE`), `editingId` (`null`), `nextLocalId` (501) and `toastTimer` (`null`)
- `AVATAR_COLORS`: an array of six hex colors

#### Why it matters

The `comments` array is the app’s notepad. JSONPlaceholder doesn’t save changes, so every add, edit and delete is written here, and the screen is always drawn from it. Because `setup.js` loads first, all four other files can read and change it.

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

{{code js/setup.js 1-19}}

#### Explanation

- **`API_URL`** Written once, used by every request. If the address changes, you change one line.
- **`SERVER_MAX_ID = 500`** The server has comments 1 to 500. Any higher id is one we created.
- **`editingId = null`** `null` means the form is adding; a number means it’s editing that comment.
- **`const` vs `let`** `comments` is `let` because Exercise 16 replaces the whole array.

- [ ] Mark exercise 13 as done

Exercise 14

### DOM references

js/setup.js JavaScript

#### Problem

Below the settings in `js/setup.js`, find every element the app needs with `document.getElementById` and save each in a `const`: the search and filter controls, result count, loading and error boxes, retry button, comment list, empty state and Show more button; the form section, heading, form, four inputs, character counter, submit and cancel buttons; the dialog and its two buttons; and the toast.

#### Why it matters

Finding an element once and saving it is like saving a number in your phone’s contacts: you don’t search the whole page every time you need it. Saving them in the first file means every other file can use them.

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

{{code js/setup.js 21-49}}

#### Explanation

- **Why `const`** The variable always points to the same element, even when the element’s content changes.
- **A typo here** `getElementById` returns `null`, and the console later says “Cannot read properties of null”.

- [ ] Mark exercise 14 as done

Exercise 15

### Helper functions

js/setup.js JavaScript Accessibility

#### Problem

At the end of `js/setup.js`, add small helpers:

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

{{code js/setup.js 51-116}}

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

`js/api.js`, and the start of `js/main.js`

Checkpoint

Refreshing shows the red error box on purpose, and `createComment()` works from the console.

Exercise 16

### GET, POST, PUT and DELETE

js/api.js JavaScript API Error handling

#### Problem

In `js/api.js`, add a header comment and four `async` functions:

- `fetchComments()`: show loading, hide errors, clear the list; **GET** `API_URL`; check `response.ok`; save the JSON into `comments`; then call `populatePostFilter()` and `renderComments()`. On any error, log it and show a friendly message. Always hide loading at the end.
- `createComment(commentData)`: **POST** the data as JSON, give the result your own id from `nextLocalId`, add it to the **start** of `comments`, and return it
- `updateComment(id, commentData)`: **PUT** the updated comment (only for server comments, ids 1–500), then replace it in `comments`
- `deleteComment(id)`: **DELETE** (only for server comments), then remove it from `comments`

Then start `js/main.js`: a header comment saying it loads last, and section 9 at the **very bottom**: a comment line and `fetchComments();`.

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

The red error box on the page is **expected**. The GET worked, but `fetchComments` then calls `populatePostFilter`, which you write next, in `render.js`. Your `try`/`catch` caught it and showed a friendly message instead of crashing. That’s error handling doing its job.

Hint

- `const response = await fetch(url);` then `if (!response.ok) { throw new Error(...); }`.
- A write request needs options: `{ method: "POST", headers: { "Content-Type": "application/json; charset=UTF-8" }, body: JSON.stringify(data) }`.
- JSONPlaceholder answers every POST with id 501, so set `savedComment.id = nextLocalId; nextLocalId++;`.
- `{ id: id, ...commentData }` copies every field into a new object. `findIndex` finds where to put it; `filter` removes one item.
- `try { } catch (error) { } finally { }`: `finally` runs whether it worked or not.

Solution and explanation

{{file js/api.js}}

{{code js/main.js 1-2 | the top of main.js}}

{{code js/main.js 94-96 | at the very bottom of main.js}}

#### Explanation

- **`async` / `await`** `await` waits for the server without freezing the page, like waiting for your number at a fast-food counter.
- **`response.ok`** `fetch` only fails when there’s no connection. A 404 or 500 still counts as a response, so we check `ok` and `throw` ourselves.
- **`finally`** The spinner always disappears, whether the request worked or failed.
- **`JSON.stringify` / `response.json()`** One turns an object into JSON text to send; the other turns JSON text back into an object.
- **`unshift`** Adds the new comment to the start of the array, so it shows first.
- **Skipping PUT/DELETE for ids above 500** Those comments don’t exist on the server, so it would answer with an error. They’re updated locally only.
- **Calling a function from another file** `fetchComments` lives in `api.js` but runs from `main.js`. That works because `main.js` loads after `api.js`.
- **Section 9 stays last** From now on, everything you add to `main.js` goes **above** the `9. Start the app` comment.

- [ ] Mark exercise 16 as done

Phase 6 Exercises 17–18

## Show and search the comments

Turn the `comments` array into elements on the page, then filter them by search text and post number. Both go in `js/render.js`.

Builds

`js/render.js` sections 5 and 6

Checkpoint

Refreshing shows “Showing 12 of 500 comments” and the first 12 comments.

Exercise 17

### Render the comments

js/render.js JavaScript Accessibility

#### Problem

In `js/render.js`, add a header comment and the rendering section:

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

{{code js/render.js 1-141}}

#### Explanation

- **Building, not typing** Every comment row is created by code from the data, which is why it’s called dynamic display.
- **`dataset`** Stores the comment’s id and the button’s action on the elements themselves.
- **`postId % AVATAR_COLORS.length`** `%` gives the remainder, picking one of 6 colors; comments on the same post share a color.
- **`commentList.innerHTML = ""`** Safe here: it clears the list, and no user text is involved.

- [ ] Mark exercise 17 as done

Exercise 18

### Search and filter

js/render.js JavaScript

#### Problem

At the end of `js/render.js`, add:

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

Hint

- `comments.filter((comment) => ...)` keeps the items where the arrow function returns `true`.
- `text.toLowerCase().includes(term)` checks if one string contains another.
- The dropdown’s value is text, so compare with `Number(selectedPost)`.
- An empty search should match everything: start with `term === "" || ...`.

Solution and explanation

{{code js/render.js 143-166}}

#### Explanation

- **`trim().toLowerCase()`** Ignores extra spaces and capitals, so “ Dolor” finds “dolor”.
- **`matchesPost && matchesSearch`** A comment must pass both tests to be shown.
- **Reset to page one** A new search starts from the first 12 results.

- [ ] Mark exercise 18 as done

Phase 7 Exercises 19–21

## The form and user actions

Validate the form, add editing, saving and deleting, then connect everything with event listeners.

Builds

`js/form.js`, and the rest of `js/main.js`

Checkpoint

All nine final tests pass: search, filter, view, validation, add, edit, delete, Show more and phone view.

Exercise 19

### Validate the form

js/form.js JavaScript Validation

#### Problem

In `js/form.js`, add a header comment, then:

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

{{code js/form.js 1-71}}

#### Explanation

- **The `errors` object** Empty means valid; each failed rule adds one message under the field’s id.
- **`EMAIL_PATTERN.test(email)`** Returns `true` for a match. The `!` flips it, so the error is added when it doesn’t match.
- **`errors[fieldId] || ""`** The message if there is one, otherwise an empty string, which clears old errors.
- **`aria-invalid`** Tells screen readers which fields have problems.

- [ ] Mark exercise 19 as done

Exercise 20

### Edit, submit and delete

js/form.js · js/main.js JavaScript API Error handling

#### Problem

At the end of `js/form.js`, add:

- `startEditing(id)`: remember the id, fill the form with that comment, change the heading to “Edit comment #id” and the button to **Save changes**, show Cancel, add `is-editing`, and scroll to the form
- `resetForm()`: undo all of that
- `handleFormSubmit(event)`: stop the page reload, validate (focus the first bad field and stop if there are errors), disable the button, then call `updateComment` or `createComment`, show a toast, reset and re-render. On failure, show a red toast. Always re-enable the button.

Then in `js/main.js`, below the header and above section 9, add:

- `handleDelete(id, button)`: ask with `confirm()`, then call `deleteComment`, re-render and show a toast

#### Why it matters

These connect the form to the API functions from Exercise 16, completing create, update and delete.

Hint

- `event.preventDefault()` stops a form from reloading the page.
- `Object.keys(errors).length > 0` checks if the errors object has anything in it.
- Disable the button while saving: `submitBtn.disabled = true;`, so it can’t be clicked twice.
- `confirm("Delete…?")` returns `true` for OK and `false` for Cancel.

Solution and explanation

{{code js/form.js 73-148}}

{{code js/main.js 4-31}}

#### Explanation

- **`preventDefault()`** Without it, submitting reloads the page and everything is lost.
- **Validate first** Nothing is sent until the input passes every rule.
- **`try` / `catch` / `finally`** Cooking with a plan B: try the dish; if it burns, apologize; whatever happens, turn off the stove (re-enable the button).
- **If you delete the comment you’re editing** `resetForm()` clears the form so you can’t save a comment that’s gone.
- **Why `handleDelete` is in `main.js`** It uses `resetForm` from `form.js`, so it lives in the file that loads after it, next to the listener that calls it.

- [ ] Mark exercise 20 as done

Exercise 21

### Event listeners: connect everything

js/main.js JavaScript Best practice

#### Problem

In `js/main.js`, below `handleDelete` and above section 9, add the listeners:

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

**Final test list.** 1. Search “dolor”: matches highlighted. 2. Pick a post. 3. View a comment. 4. Submit the empty form: errors appear. 5. Add a valid comment. 6. Edit and save. 7. Delete. 8. Show more. 9. Phone view with Ctrl+Shift+M.

Hint

- Syntax: `element.addEventListener("click", functionName);`.
- Event delegation: `event.target.closest(".action-btn")` finds the button even if you clicked text inside it, and returns `null` for clicks elsewhere.
- `button.closest(".comment-item").dataset.id` reads the id from the row; wrap it in `Number()`.
- A click on the dialog’s backdrop has `event.target === detailsDialog`.

Solution and explanation

{{code js/main.js 33-92}}

#### Explanation

- **`input` vs `change`** `input` fires on every keystroke (live search); `change` fires when a new option is picked.
- **Event delegation** Like a receptionist: one listener on the list handles every button, including buttons added later.
- **`closest()`** Walks up from the clicked element until it finds a match.
- **Done** Your files now match the finished project line for line.

- [ ] Mark exercise 21 as done

## You’ve built Feedback Desk
