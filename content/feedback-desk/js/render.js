/* Feedback Desk – render.js
   Draws the list and dialog, and handles search and filter. */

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
