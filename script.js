const form = document.getElementById("feedbackForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  note.textContent = "Thank you! Your feedback has been received in this demo.";
  form.reset();
});
