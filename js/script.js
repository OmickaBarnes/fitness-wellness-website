/* ==========================================================================
   FitWell Guide — script.js
   Simple, well-commented JavaScript for:
   1. The mobile navigation menu toggle
   2. Contact form validation and a success message
   No data is sent anywhere — this is a static academic project.
   ========================================================================== */

// Run everything after the page has fully loaded.
document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  setupContactForm();
});

/* --------------------------------------------------------------------------
   1. Mobile navigation menu
   On screens below 768px the navigation is hidden and a "Menu" button
   appears. Clicking the button opens or closes the menu.
   -------------------------------------------------------------------------- */
function setupMobileMenu() {
  var toggleButton = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");

  // If this page has no toggle button or nav, stop here.
  if (!toggleButton || !nav) {
    return;
  }

  toggleButton.addEventListener("click", function () {
    // Add or remove the "open" class, which shows/hides the menu in CSS.
    var isOpen = nav.classList.toggle("open");

    // Update the button so screen readers know the menu state.
    toggleButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggleButton.textContent = isOpen ? "Close ✕" : "Menu ☰";
  });
}

/* --------------------------------------------------------------------------
   2. Contact form
   The form does not send real messages. When the user submits:
   - Default submission is prevented.
   - Each required field is checked.
   - If everything is valid, a clear success message is shown
     and the form is reset.
   -------------------------------------------------------------------------- */
function setupContactForm() {
  var form = document.getElementById("contact-form");

  // Only the contact page has this form.
  if (!form) {
    return;
  }

  var successMessage = document.getElementById("form-success");

  form.addEventListener("submit", function (event) {
    // Stop the browser from actually submitting the form.
    event.preventDefault();

    // Remove any error messages from a previous attempt.
    clearErrors(form);

    // Check every field. If all are valid, show the success message.
    var formIsValid = validateForm(form);

    if (formIsValid) {
      successMessage.textContent =
        "Thank you. Your message has been prepared for review.";
      successMessage.classList.add("visible");

      form.reset();

      // Move keyboard/screen-reader focus to the message so it is announced.
      successMessage.setAttribute("tabindex", "-1");
      successMessage.focus();
    }
  });
}

/* Check each required field and return true only if all fields pass. */
function validateForm(form) {
  var valid = true;

  var name = form.elements["name"];
  var email = form.elements["email"];
  var subject = form.elements["subject"];
  var message = form.elements["message"];

  if (name.value.trim() === "") {
    showError(name, "Please enter your name.");
    valid = false;
  }

  if (email.value.trim() === "") {
    showError(email, "Please enter your email address.");
    valid = false;
  } else if (!isValidEmail(email.value.trim())) {
    showError(email, "Please enter a valid email address, e.g. name@example.com.");
    valid = false;
  }

  if (subject.value.trim() === "") {
    showError(subject, "Please enter a subject.");
    valid = false;
  }

  if (message.value.trim() === "") {
    showError(message, "Please enter a message.");
    valid = false;
  }

  return valid;
}

/* Simple email pattern check: text @ text . text */
function isValidEmail(value) {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(value);
}

/* Show an error message directly under a field. */
function showError(field, messageText) {
  field.classList.add("invalid");

  var error = document.createElement("p");
  error.className = "field-error";
  error.textContent = messageText;

  // Place the error just after the field inside its form group.
  field.parentNode.appendChild(error);
}

/* Remove all previous error messages and error styling. */
function clearErrors(form) {
  var errors = form.querySelectorAll(".field-error");
  errors.forEach(function (error) {
    error.remove();
  });

  var invalidFields = form.querySelectorAll(".invalid");
  invalidFields.forEach(function (field) {
    field.classList.remove("invalid");
  });
}
