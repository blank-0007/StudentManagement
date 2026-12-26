try {
  document.documentElement.dataset.theme = localStorage.getItem("lab:theme:v1") || "light";
} catch {
  document.documentElement.dataset.theme = "light";
}
