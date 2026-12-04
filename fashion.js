// Size / colour selection
["sizeRow", "colourRow"].forEach((id) => {
  const row = document.getElementById(id);
  row.querySelectorAll(".opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      row.querySelectorAll(".opt").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
});
