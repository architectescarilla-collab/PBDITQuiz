/* Feedback Desk – setup.js
   Settings, app state, page elements and helper functions. Load FIRST. */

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
