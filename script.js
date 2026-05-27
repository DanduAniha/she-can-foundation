function showMessage(){
    alert("Thank you for joining She Can Foundation!");
}
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Message sent successfully!");

  form.reset();
});