const toggleMode = document.getElementById("toggle-mode");
toggleMode.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});

const lightMode = document.getElementById("light-mode");
lightMode.addEventListener("click", () => {
  document.documentElement.classList.remove("dark");
  localStorage.setItem("theme", "light");
});

const darkMode = document.getElementById("dark-mode");
darkMode.addEventListener("click", () => {
  document.documentElement.classList.add("dark");
  localStorage.setItem("theme", "dark");
});
