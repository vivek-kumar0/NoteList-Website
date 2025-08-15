document.getElementById('feedbackForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent('New Feedback from ' + name);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nFeedback:\n${message}`);
  
  const mailtoLink = `mailto:vivekkumar21850@gmail.com?subject=${subject}&body=${body}`;
  window.location.href = mailtoLink;
});
