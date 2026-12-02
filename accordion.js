(function () {
  function isRecent(titleText) {
    const match = titleText.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (!match) return false;

    const month = parseInt(match[1], 10) - 1;
    const day = parseInt(match[2], 10);
    let year = parseInt(match[3], 10);
    if (year < 100) year += 2000;

    const entryDate = new Date(year, month, day);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const diffDays = (today - entryDate) / (1000 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= 1;
  }

  function buildAccordions() {
    const style = document.createElement("style");
    style.textContent = `
      .markdown-body > h1:first-child, header, .footer { display: none !important; }
      .markdown-body { font-family: system-ui, -apple-system, sans-serif; margin-top: 16px !important; }
      details.motd-entry { border: 1px solid #d0d7de; border-radius: 6px; padding: 10px 14px; margin-bottom: 10px; }
      details.motd-entry > summary { cursor: pointer; font-weight: 600; font-size: 1.02em; }
      details.motd-entry > ul { margin-top: 8px; margin-bottom: 4px; }
      .motd-new-badge {
        display: inline-block;
        background-color: #cf222e;
        color: #ffffff;
        font-weight: 700;
        font-size: 0.78em;
        padding: 2px 6px;
        border-radius: 4px;
        margin-right: 6px;
        vertical-align: middle;
        letter-spacing: 0.04em;
      }
    `;
    document.head.appendChild(style);

    const headings = Array.from(document.querySelectorAll("h2"));
    headings.forEach((h2, index) => {
      const details = document.createElement("details");
      details.className = "motd-entry";
      if (index === 0) details.open = true;

      const summary = document.createElement("summary");
      const titleText = h2.textContent.trim();

      if (isRecent(titleText)) {
        const badge = document.createElement("span");
        badge.className = "motd-new-badge";
        badge.textContent = "NEW";
        summary.appendChild(badge);
      }

      summary.appendChild(document.createTextNode(titleText));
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
