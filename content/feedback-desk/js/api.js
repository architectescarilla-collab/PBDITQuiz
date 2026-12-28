/* Feedback Desk – api.js
   GET, POST, PUT and DELETE requests. */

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
