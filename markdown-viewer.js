const content = document.querySelector("#markdown-content");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function inlineMarkdown(value) {
  let output = escapeHtml(value);
  output = output.replace(/`([^`]+)`/g, "<code>$1</code>");
  output = output.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  output = output.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  output = output.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">');
  output = output.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, href) => {
    const external = /^[a-z]+:/i.test(href);
    return `<a href="${href}"${external ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
  });
  return output;
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  let html = "";
  let paragraph = [];
  let list = null;

  const flushParagraph = () => {
    if (paragraph.length) {
      html += `<p>${inlineMarkdown(paragraph.join(" "))}</p>`;
      paragraph = [];
    }
  };
  const closeList = () => {
    if (list) {
      html += `</${list}>`;
      list = null;
    }
  };

  for (const line of lines) {
    if (!line.trim()) {
      flushParagraph();
      closeList();
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      html += `<h${level}>${inlineMarkdown(heading[2])}</h${level}>`;
      continue;
    }
    const unordered = line.match(/^[-*]\s+(.*)$/);
    if (unordered) {
      flushParagraph();
      if (list !== "ul") {
        closeList();
        html += "<ul>";
        list = "ul";
      }
      html += `<li>${inlineMarkdown(unordered[1])}</li>`;
      continue;
    }
    const quote = line.match(/^>\s?(.*)$/);
    if (quote) {
      flushParagraph();
      closeList();
      html += `<blockquote>${inlineMarkdown(quote[1])}</blockquote>`;
      continue;
    }
    closeList();
    paragraph.push(line.trim());
  }
  flushParagraph();
  closeList();
  content.innerHTML = html;

  const file = new URLSearchParams(location.search).get("file") || "";
  const base = file.includes("/") ? file.slice(0, file.lastIndexOf("/") + 1) : "";
  content.querySelectorAll("img").forEach(image => {
    if (!/^(?:https?:|data:)/.test(image.src) && !image.getAttribute("src").startsWith(base)) {
      image.setAttribute("src", base + image.getAttribute("src"));
    }
  });
  content.querySelectorAll("a").forEach(link => {
    const href = link.getAttribute("href");
    if (!href || /^(?:https?:|mailto:|#)/.test(href)) return;
    if (/\.md(?:[#?]|$)/i.test(href)) {
      link.setAttribute("href", "markdown-viewer.html?file=" + encodeURIComponent(base + href));
    } else {
      link.setAttribute("href", base + href);
      if (/\.pdf(?:[#?]|$)/i.test(href)) {
        link.setAttribute("download", "");
      }
    }
  });
}

const file = new URLSearchParams(location.search).get("file") || "makes/week01.md";
if (!/^([a-z0-9-]+\/)*[a-z0-9._-]+\.md$/i.test(file)) {
  content.innerHTML = "<h1>Page not found</h1><p><a href=\"index.html#makes\">Return to the make archive</a></p>";
} else {
  fetch(file)
    .then(response => {
      if (!response.ok) throw new Error("Could not load the project page.");
      return response.text();
    })
    .then(markdown => {
      renderMarkdown(markdown);
      const heading = content.querySelector("h1");
      if (heading) document.title = heading.textContent + " — Jaylyn";
    })
    .catch(() => {
      content.innerHTML = "<h1>Unable to load this make</h1><p><a href=\"index.html#makes\">Return to the make archive</a></p>";
    });
}
