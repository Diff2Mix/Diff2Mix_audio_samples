function formatSampleLabel(label) {
  const replacements = {
    distrib: "Diff2Mix-D",
    dms: "Diff2Mix-P",
    megami: "MEGAMI",
    diffmst: "Diff-MST",
    stito: "ST-ITO",
  };
  return replacements[label] || label;
}

function createSample(sample) {
  const article = document.createElement("article");
  article.className = "sample";

  const meta = document.createElement("div");
  meta.className = "sample-meta";

  const title = document.createElement("div");
  title.className = "sample-name";
  title.textContent = formatSampleLabel(sample.label);
  meta.appendChild(title);

  const audio = document.createElement("audio");
  audio.controls = true;
  audio.preload = "none";
  audio.src = sample.path;

  article.append(meta, audio);
  return article;
}

function createSampleRow(samples) {
  const row = document.createElement("div");
  row.className = "sample-row";
  samples.forEach((sample) => row.appendChild(createSample(sample)));
  return row;
}

function render() {
  const questions = document.getElementById("questions");

  window.PRESENTATION_DATA.sections.forEach((sectionData) => {
    const section = document.createElement("section");
    section.className = "question-section";

    const sectionTitle = document.createElement("h2");
    sectionTitle.className = "section-title";
    sectionTitle.textContent = sectionData.title;
    section.appendChild(sectionTitle);

    sectionData.questions.forEach((question) => {
      const card = document.createElement("article");
      card.className = "question";
      card.appendChild(createSampleRow(question.samples));
      section.appendChild(card);
    });

    questions.appendChild(section);
  });
}

render();
