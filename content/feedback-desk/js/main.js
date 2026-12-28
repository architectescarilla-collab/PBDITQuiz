/* Feedback Desk – main.js
   Delete action, event listeners, and starting the app. Load LAST. */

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

/* ---------- 9. Start the app ---------- */

fetchComments();
