const links = {
  github: "https://github.com/mrshouryathakur2007-cmyk",
  repositories: "https://github.com/mrshouryathakur2007-cmyk/ML_LabFiles",
  linkedin: "https://www.linkedin.com/in/shourya-singh-929871382",
  email: "mailto:mrshouryathakur2007@gmail.com"
};

const projects = [
  {
    index: "01",
    status: "GitHub Notebook",
    title: "Machine Learning Lab 1",
    description:
      "Introductory notebook demonstrating machine learning practice through structured code, documented outputs, and lab-based implementation.",
    stack: ["Jupyter Notebook", "Python", "ML Fundamentals"],
    link: "https://github.com/mrshouryathakur2007-cmyk/ML_LabFiles/blob/main/Shourya_ML%20Lab%201.ipynb"
  },
  {
    index: "02",
    status: "GitHub Notebook",
    title: "Machine Learning Lab 2",
    description:
      "Follow-up lab submission with expanded notebook work, practical experimentation, and a more detailed machine learning workflow.",
    stack: ["Python", "Data Workflow", "Experiments"],
    link: "https://github.com/mrshouryathakur2007-cmyk/ML_LabFiles/blob/main/Shourya_ML%20Lab%202.ipynb"
  },
  {
    index: "03",
    status: "GitHub Notebook",
    title: "Machine Learning Lab 3",
    description:
      "Detailed lab notebook focused on applying learned concepts through a longer exercise, recorded outputs, and readable organization.",
    stack: ["Analysis", "Notebook", "Implementation"],
    link: "https://github.com/mrshouryathakur2007-cmyk/ML_LabFiles/blob/main/Shourya_ML%20Lab%203.ipynb"
  },
  {
    index: "04",
    status: "GitHub Notebook",
    title: "Machine Learning Lab 4",
    description:
      "Advanced entry in the current public repository, useful for reviewing consistency, growth, and technical presentation across submissions.",
    stack: ["ML Practice", "Jupyter", "GitHub"],
    link: "https://github.com/mrshouryathakur2007-cmyk/ML_LabFiles/blob/main/Shourya_ML%20Lab%204.ipynb"
  }
];

const projectGrid = document.querySelector("#project-grid");

projects.forEach((project) => {
  const card = document.createElement("a");
  card.className = "project-card";
  card.href = project.link;
  card.target = "_blank";
  card.rel = "noreferrer";

  card.innerHTML = `
    <div>
      <div class="project-top">
        <span class="project-index">${project.index}</span>
        <span class="project-status">${project.status}</span>
      </div>
      <h3>${project.title}</h3>
    </div>
    <p>${project.description}</p>
    <div class="project-stack">
      ${project.stack.map((item) => `<span>${item}</span>`).join("")}
    </div>
  `;

  projectGrid.appendChild(card);
});

window.addEventListener("load", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
