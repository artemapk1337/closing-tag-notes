const memoryDialog = document.querySelector("#memory");
document
  .querySelector("#save-button")
  .addEventListener("click", () => memoryDialog.showModal());
document.querySelectorAll(".card").forEach((card) => {
  const icon = card.querySelector(".like-icon");
  card.addEventListener("click", (event) => {
    if (!event.target.closest("button")) return;
    card
      .querySelectorAll("button")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(icon.classList.contains("is-liked")),
        ),
      );
  });
});
