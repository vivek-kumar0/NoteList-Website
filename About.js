// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Toggle Feedback Popup
  window.toggleFeedback = function (show) {
    const overlay = document.getElementById("feedbackOverlay");
    if (overlay) {
      overlay.style.display = show ? "flex" : "none";
    }
  };

  // Handle Feedback Form Submission
  const feedbackForm = document.getElementById("feedbackForm");
  const successMessage = document.getElementById("successMessage");

  if (feedbackForm) {
    feedbackForm.addEventListener("submit", function (e) {
      e.preventDefault();
      fetch(feedbackForm.action, {
        method: "POST",
        body: new FormData(feedbackForm),
        headers: {
          Accept: "application/json"
        }
      })
        .then(response => {
          if (response.ok) {
            feedbackForm.reset();
            if (successMessage) successMessage.style.display = "block";
          } else {
            alert("Oops! Something went wrong. Please try again.");
          }
        })
        .catch(() => {
          alert("Network error. Please check your connection.");
        });
    });
  }
});
