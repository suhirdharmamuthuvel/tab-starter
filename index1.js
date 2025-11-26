const about = document.querySelector(".about");
const buttons = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".content");

about.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  buttons.forEach(btn => btn.classList.remove("active"));
  contents.forEach(content => content.classList.remove("active"));

  e.target.classList.add("active");
  document.getElementById(id).classList.add("active");
});
