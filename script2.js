const form = document.getElementById("todoform");
const input = document.getElementById("taskinput");
const list = document.getElementById("tasklist");

form.onsubmit = function(e) {
  e.preventDefault();
  list.innerHTML += `<li onclick="this.classList.toggle('done')">${input.value}</li>`;
  input.value = "";
};
document.getElementById("contactform").addEventListener("submit", function (event) {
  event.preventDefault(); 
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name.length < 3) {
    alert("Name must be at least 3 characters long.");
    return;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }
  if (message.length < 10) {
    alert("Message must be at least 10 characters long.");
    return;
  }
  alert("Message Sent Successfully!\n\nName: " + name + "\nEmail: " + email + "\nMessage: " + message);
  this.reset();
});
