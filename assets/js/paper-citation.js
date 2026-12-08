const citation = document.querySelector(".paper-citation");
const copyButton = citation.querySelector("[data-copy-bibtex]");
const status = citation.querySelector("[data-bibtex-status]");

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.querySelector("code").textContent);
      status.textContent = "Copied.";
    } catch {
      status.textContent = "Copy unavailable. Download the .bib file instead.";
    }
  });
}
