const projects = [
  {
    title: "Campus Club Website",
    description: "A responsive club site with event cards and contact form.",
    tags: ["HTML", "CSS", "Accessibility"],
  },
  {
    title: "Expense Tracker",
    description: "A small app that tracks monthly spending with local storage.",
    tags: ["JavaScript", "LocalStorage"],
  },
  {
    title: "Study Timer",
    description: "A focused Pomodoro timer for exam preparation.",
    tags: ["JavaScript", "UI"],
  },
];

const list = document.querySelector("#project-list");

list.innerHTML = projects
  .map(
    (project) => `
      <article class="project-card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <small>${project.tags.join(" / ")}</small>
      </article>
    `,
  )
  .join("");
