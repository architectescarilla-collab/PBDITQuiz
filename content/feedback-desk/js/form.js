/* Feedback Desk – form.js
   Form validation, add and edit. */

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
