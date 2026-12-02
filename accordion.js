(function () {
  function buildAccordions() {
    const style = document.createElement("style");
    style.textContent = `
      .markdown-body > h1:first-child, header, .footer { display: none !important; }
      .markdown-body { font-family: system-ui, -apple-system, sans-serif; margin-top: 16px !important; }
      details.motd-entry { border: 1px solid #d0d7de; border-radius: 6px; padding: 10px 14px; margin-bottom: 10px; }
      details.motd-entry > summary { cursor: pointer; font-weight: 600; font-size: 1.02em; }
      details.motd-entry > ul { margin-top: 8px; margin-bottom: 4px; }
    `;
    document.head.appendChild(style);

    const headings = Array.from(document.querySelectorAll("h2"));
    headings.forEach((h2, index) => {
      const details = document.createElement("details");
      details.className = "motd-entry";
      if (index === 0) details.open = true;

      const summary = document.createElement("summary");
      summary.textContent = h2.textContent;
      details.appendChild(summary);

      let next = h2.nextElementSibling;
      while (
        next &&
        next.tagName !== "H2" &&
        next.tagName !== "H1" &&
        next.tagName !== "SCRIPT" &&
        next.tagName !== "STYLE" &&
        next.tagName !== "FOOTER" &&
        !next.classList.contains("footer") &&
        !next.querySelector("script")
      ) {
        const current = next;
        next = next.nextElementSibling;
        details.appendChild(current);
      }

      h2.replaceWith(details);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildAccordions);
  } else {
    buildAccordions();
  }
})();
