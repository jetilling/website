const copyButton = document.querySelector("[data-copy-email]");

copyButton?.addEventListener("click", async () => {
  const email = copyButton.dataset.copyEmail;
  const status = copyButton.parentElement.querySelector("[role='status']");

  try {
    await navigator.clipboard.writeText(email);
    status.textContent = "Copied!";
  } catch {
    // Clipboard access can be blocked, so show the address instead
    status.textContent = email;
  }
});
