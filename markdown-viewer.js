const content = document.querySelector("#markdown-content");
const exhibitTitles = {
  "makes/week01.md": "Reading the Digital Humanities Atlas",
  "makes/week02.md": "A Selfie, Reimagined",
  "makes/week03.md": "Six Panels, One Story",
  "makes/week04.md": "Please Speed: The Meme Remix",
  "makes/week05.md": "Reading Poe Through Patterns",
  "makes/week06.md": "Where AI Lives: Infrastructure Maps",
  "makes/week07.md": "Make 6 supplemental notes",
  "makes/week08.md": "Tracing the Social Web",
  "makes/week09.md": "Learning Spanish, One Image at a Time",
  "makes/week10.md": "Playful Machines: AI and Game Design",
  "makes/week11.md": "Behind the Filter: Content Moderation and Labor",
  "makes/week12.md": "The Material Footprint of AI",
  "makes/week13.md": "Imagining AI's Future"
};
const makeLabels = {
  "makes/week01.md": "Make 01 · Week 01",
  "makes/week02.md": "Make 02 · Week 03",
  "makes/week03.md": "Make 03 · Week 04",
  "makes/week04.md": "Make 04 · Week 05",
  "makes/week05.md": "Make 05 · Week 06",
  "makes/week06.md": "Make 06 · Week 07",
  "makes/week07.md": "Supplement · Week 07",
  "makes/week08.md": "Make 07 · Week 08",
  "makes/week09.md": "Make 08 · Week 09",
  "makes/week10.md": "Make 09 · Week 10",
  "makes/week11.md": "Make 10 · Week 11",
  "makes/week12.md": "Make 11 · Week 12",
  "makes/week13.md": "Make 12 · Week 13"
};
const exhibitTitlesEs = {
  "makes/week01.md": "Lectura del atlas de humanidades digitales",
  "makes/week02.md": "Una selfie, reinventada",
  "makes/week03.md": "Seis viñetas, una historia",
  "makes/week04.md": "Please Speed: remezcla de un meme",
  "makes/week05.md": "Leer a Poe a través de patrones",
  "makes/week06.md": "Dónde vive la IA: mapas de infraestructura",
  "makes/week07.md": "Notas complementarias del Trabajo 6",
  "makes/week08.md": "Trazando la red social",
  "makes/week09.md": "Aprender español, una imagen a la vez",
  "makes/week10.md": "Máquinas lúdicas: IA y diseño de juegos",
  "makes/week11.md": "Detrás del filtro: moderación de contenido y trabajo",
  "makes/week12.md": "La huella material de la IA",
  "makes/week13.md": "Imaginar el futuro de la IA"
};
const makeLabelsEs = {
  "makes/week01.md": "Proyecto 01 · Semana 01",
  "makes/week02.md": "Proyecto 02 · Semana 03",
  "makes/week03.md": "Proyecto 03 · Semana 04",
  "makes/week04.md": "Proyecto 04 · Semana 05",
  "makes/week05.md": "Proyecto 05 · Semana 06",
  "makes/week06.md": "Proyecto 06 · Semana 07",
  "makes/week07.md": "Suplemento · Semana 07",
  "makes/week08.md": "Proyecto 07 · Semana 08",
  "makes/week09.md": "Proyecto 08 · Semana 09",
  "makes/week10.md": "Proyecto 09 · Semana 10",
  "makes/week11.md": "Proyecto 10 · Semana 11",
  "makes/week12.md": "Proyecto 11 · Semana 12",
  "makes/week13.md": "Proyecto 12 · Semana 13"
};
const embeds = {
  "makes/week01.md": {
    title: "Watch the Mapping the Republic of Letters introduction",
    description: "The project website blocks framing, so this embedded project-introduction video is shown here. Use the original site link below to explore the project.",
    url: "https://player.vimeo.com/video/63630059",
    fallbackUrl: "http://republicofletters.stanford.edu/",
    fallbackLabel: "Open Mapping the Republic of Letters",
    kind: "video"
  },
  "makes/week02.md": {
    title: "View the Make 2 AI selfie submission",
    description: "The submitted PDF is available here, with the two generated portraits shown in the project text below.",
    url: "makes/AI%20Selfie%20-%20Jaylyn%20Hayward%20%281%29.pdf",
    kind: "document"
  },
  "makes/week03.md": {
    title: "View the Make 3 comic submission",
    description: "Open the original comic PDF here, or use the comic preview in the project text below.",
    url: "makes/comic-and-storytelling.pdf",
    kind: "document"
  },
  "makes/week05.md": {
    title: "Explore the text in Voyant",
    description: "The saved Voyant view loads, but its results foreground Gutenberg boilerplate. The original interactive link remains available while I confirm a cleaned corpus.",
    url: "https://voyant-tools.org/tool/Links/?query=gutenberg&query=work&query=works&corpus=f6cf116fc53e602d447aac45b926e703",
    kind: "voyant"
  },
  "makes/week06.md": {
    title: "Explore the AI infrastructure map",
    description: "Pan and zoom the Google My Maps exhibit.",
    url: "https://www.google.com/maps/d/embed?mid=1N86dIVbvMslqVm61TfQGK13KbQ3nxnY&ll=6.331374560868419%2C-0.32269925000001365&z=3",
    kind: "map"
  },
  "makes/week08.md": {
    title: "Explore the interactive Social Media Web map",
    description: "Explore the Kumu map of social-media platform and organization relationships.",
    url: "https://embed.kumu.io/0c0a67c4e5e8f04ba7b37350fd1f237e#untitled-map",
    kind: "network"
  },
  "makes/week09.md": {
    title: "Explore the Make 8 image series",
    description: "View the initial banner and three later style variations.",
    kind: "gallery",
    images: [
      {
        src: "makes/image-series/first-result.jpg",
        alt: "Initial Spanish-learning and travel banner concept",
        caption: "Initial banner"
      },
      {
        src: "makes/image-series/cartoon-version.jpg",
        alt: "Cartoon-style variation of the Spanish-learning and travel banner",
        caption: "Cartoon variation"
      },
      {
        src: "makes/image-series/professional-version.jpg",
        alt: "Professional-style variation of the Spanish-learning and travel banner",
        caption: "Professional variation"
      },
      {
        src: "makes/image-series/final-stylized-version.jpg",
        alt: "Final superhero-inspired variation of the Spanish-learning and travel banner",
        caption: "Final stylized variation"
      }
    ]
  },
  "makes/week10.md": {
    title: "Play Three Floors to Freedom",
    description: "Play the exported Twine game here, or open it in a separate tab.",
    url: "makes/three-floors-to-freedom.html",
    kind: "game"
  },
  "makes/week11.md": {
    title: "View the Make 10 AI and labor infographic",
    description: "The submitted infographic PDF is embedded here, with a direct PDF link below as a fallback.",
    url: "makes/Content%20Moderation%20-%20InfoGraphic%20%281%29.pdf",
    kind: "document"
  },
  "makes/week13.md": {
    title: "View the AI Presidency Canva design",
    titleEs: "Ver el diseño de Canva sobre la presidencia de IA",
    description: "The public Canva view is embedded here, with a direct link below to open it separately.",
    descriptionEs: "La vista pública de Canva está incrustada aquí, con un enlace abajo para abrirla por separado.",
    url: "https://www.canva.com/design/DAHcmvTtF6E/4OuOSemiclDO4IcGEj6AAQ/view?embed",
    fallbackUrl: "https://www.canva.com/design/DAHcmvTtF6E/4OuOSemiclDO4IcGEj6AAQ/view",
    fallbackLabel: "Open the AI Presidency design in Canva",
    fallbackLabelEs: "Abrir el diseño sobre la presidencia de IA en Canva",
    kind: "canva"
  },
};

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

function resolveProjectPath(base, target) {
  const segments = [];
  for (const segment of `${base}${target}`.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") {
      if (!segments.length) return null;
      segments.pop();
    } else {
      segments.push(segment);
    }
  }
  return segments.join("/");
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
    const src = image.getAttribute("src");
    if (!/^(?:https?:|data:|\/)/i.test(src) && !src.startsWith(base)) {
      image.setAttribute("src", base + src);
    }
  });
  content.querySelectorAll("a").forEach(link => {
    const href = link.getAttribute("href");
    if (!href || /^(?:https?:|mailto:|#)/.test(href)) return;
    if (/\.md(?:[#?]|$)/i.test(href)) {
      const target = resolveProjectPath(base, href);
      if (!target || !/^([a-z0-9-]+\/)*[a-z0-9._-]+\.md$/i.test(target)) {
        link.removeAttribute("href");
        return;
      }
      link.setAttribute("href", "markdown-viewer.html?file=" + encodeURIComponent(target));
    } else {
      link.setAttribute("href", base + href);
      if (/\.pdf(?:[#?]|$)/i.test(href)) {
        link.setAttribute("download", "");
      }
    }
  });

  if (file.startsWith("makes/week")) {
    addMakeTabs(file);
  }
}

function addMakeTabs(file) {
  const headings = [...content.children];
  const title = headings.shift();
  if (!title || title.tagName !== "H1") return;
  const isSpanish = localStorage.getItem("language") === "es";
  const exhibitTitle = isSpanish ? exhibitTitlesEs[file] : exhibitTitles[file];
  if (exhibitTitle) title.textContent = exhibitTitle;
  const label = document.createElement("p");
  label.className = "eyebrow make-kicker";
  label.textContent = isSpanish ? (makeLabelsEs[file] || "Proyecto de DH 101") : (makeLabels[file] || "DH 101 project");

  const makePanel = document.createElement("section");
  makePanel.className = "make-panel";
  makePanel.id = "make-panel";
  makePanel.setAttribute("role", "tabpanel");
  makePanel.setAttribute("aria-labelledby", "make-tab");
  const takePanel = document.createElement("section");
  takePanel.className = "make-panel";
  takePanel.id = "take-panel";
  takePanel.setAttribute("role", "tabpanel");
  takePanel.setAttribute("aria-labelledby", "take-tab");
  let inTake = false;

  headings.forEach(element => {
    if (element.tagName === "H2" || element.tagName === "H3") {
      const heading = element.textContent.trim().toLowerCase();
      if ([
        "reflection",
        "artist's statement",
        "artist’s statement",
        "reflexión",
        "reflexión personal",
        "declaración artística",
        "declaración del artista"
      ].includes(heading)) {
        inTake = true;
      } else if (element.tagName === "H2" && (
        heading.startsWith("attribution") ||
        heading.startsWith("atribución") ||
        ["the artifact", "process notes", "research documentation", "accessibility", "la obra", "notas del proceso", "documentación de investigación", "accesibilidad"].includes(heading)
      )) {
        inTake = false;
      }
    }
    (inTake ? takePanel : makePanel).append(element);
  });

  const tabList = document.createElement("div");
  tabList.className = "make-tabs";
  tabList.setAttribute("role", "tablist");
  tabList.setAttribute("aria-label", "Project sections");
  const makeTab = createTab("The Make", "make-panel", true);
  const takeTab = createTab("Your Take", "take-panel", false);
  tabList.append(makeTab, takeTab);

  const embed = embeds[file];
  if (embed) makePanel.prepend(createEmbed(embed));
  content.replaceChildren(label, title, tabList, makePanel, takePanel);
  if (window.applyPortfolioLanguage) window.applyPortfolioLanguage();

  const tabs = [makeTab, takeTab];
  tabs.forEach(tab => {
    tab.addEventListener("click", () => selectTab(tab, tabs));
    tab.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const index = tabs.indexOf(tab);
      const next = tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next, tabs);
      next.focus();
    });
  });
  selectTab(makeTab, tabs);
}

function createTab(label, panelId, selected) {
  const tab = document.createElement("button");
  tab.className = "make-tab";
  tab.id = panelId === "make-panel" ? "make-tab" : "take-tab";
  tab.type = "button";
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panelId);
  tab.setAttribute("aria-selected", String(selected));
  tab.tabIndex = selected ? 0 : -1;
  tab.textContent = label;
  return tab;
}

function selectTab(selectedTab, tabs) {
  tabs.forEach(tab => {
    const selected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  });
}

function createEmbed(embed) {
  const isSpanish = viewerLanguage === "es";
  const section = document.createElement("section");
  section.className = `interactive-embed interactive-embed--${embed.kind}`;
  const heading = document.createElement("h2");
  heading.textContent = isSpanish && embed.titleEs ? embed.titleEs : embed.title;
  const description = document.createElement("p");
  description.textContent = isSpanish && embed.descriptionEs ? embed.descriptionEs : embed.description;
  section.append(heading, description);
  if (embed.images) {
    const gallery = document.createElement("div");
    gallery.className = "artifact-gallery";
    embed.images.forEach(image => {
      const figure = document.createElement("figure");
      const link = document.createElement("a");
      link.href = image.src;
      link.target = "_blank";
      link.rel = "noopener";
      const img = document.createElement("img");
      img.src = image.src;
      img.alt = image.alt;
      img.loading = "lazy";
      const caption = document.createElement("figcaption");
      caption.textContent = image.caption;
      link.append(img);
      figure.append(link, caption);
      gallery.append(figure);
    });
    section.append(gallery);
  } else {
    const frame = document.createElement("iframe");
    frame.src = embed.url;
    frame.title = embed.title;
    frame.loading = "lazy";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    if (embed.kind !== "document") frame.allowFullscreen = true;
    section.append(frame);
    const fallback = document.createElement("a");
    fallback.className = "embed-fallback";
    fallback.href = embed.fallbackUrl || embed.url;
    fallback.target = "_blank";
    fallback.rel = "noopener";
    fallback.textContent = isSpanish && embed.fallbackLabelEs
      ? embed.fallbackLabelEs
      : (embed.kind === "document"
        ? "Open this document in a new tab"
        : (embed.fallbackLabel || "Open this project in a new tab"));
    section.append(fallback);
  }
  return section;
}

const file = new URLSearchParams(location.search).get("file") || "makes/week01.md";
const viewerLanguage = localStorage.getItem("language") === "es" ? "es" : "en";
if (!/^([a-z0-9-]+\/)*[a-z0-9._-]+\.md$/i.test(file)) {
  content.innerHTML = "<h1>Page not found</h1><p><a href=\"index.html#makes\">Return to the make archive</a></p>";
} else {
  fetch(viewerLanguage === "es" ? "translations/es/" + file : file)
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
