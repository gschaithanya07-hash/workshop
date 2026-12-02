
// ==================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// Change these values to customize your portfolio.
// ==================================================

const MY_NAME = "G S Chaithanya";

const MY_BRANCH = "1st Year 1st sem Data Science";

const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/yourusername";

const LINKEDIN_URL = "https://www.linkedin.com/in/yourusername";

const SKILLS = [
  "Git & GitHub",
  "VS Code",
  "REST APIs"
];

const HOBBIES = [
  "🏏 Cricket",
  "♟️ Chess",
  "🎨 Poster Design",
  "🤖 Robotics & Tinkering",
  "🎵 Music"
];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// ==================================================
// DO NOT EDIT BELOW THIS LINE
// ==================================================

// Apply colors to the website
document.documentElement.style.setProperty(
  "--theme-color", THEME_COLOR
);

document.documentElement.style.setProperty(
  "--background-color", BACKGROUND_COLOR
);

document.documentElement.style.setProperty(
  "--card-color", CARD_COLOR
);

// Display personal information
document.getElementById("name").textContent = MY_NAME;
document.getElementById("branch").textContent = MY_BRANCH;
document.getElementById("bio").textContent = MY_BIO;
document.getElementById("footer-name").textContent = MY_NAME;

// Add social links
document.getElementById("github-link").href = GITHUB_URL;
document.getElementById("linkedin-link").href = LINKEDIN_URL;

// Display skills
const skillsContainer = document.getElementById("skills-container");

SKILLS.forEach(function(skill) {
  const card = document.createElement("div");
  card.className = "skill-card";
  card.textContent = skill;
  skillsContainer.appendChild(card);
});

// Display projects
const projectsContainer = document.getElementById("projects-container");

PROJECTS.forEach(function(project) {
  const parts = project.split("|");

  const title = parts[0].trim();
  const description = parts.slice(1).join("|").trim();

  const card = document.createElement("div");
  card.className = "project-card";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const paragraph = document.createElement("p");
  paragraph.textContent = description;

  card.appendChild(heading);
  card.appendChild(paragraph);

  projectsContainer.appendChild(card);
});

// Display hobbies
const hobbiesContainer = document.getElementById("hobbies-container");

function addHobbyCard(hobby) {
  const card = document.createElement("div");
  card.className = "hobby-card";
  card.textContent = hobby;
  hobbiesContainer.appendChild(card);
}

HOBBIES.forEach(function(hobby) {
  addHobbyCard(hobby);
});

// Add a new hobby using the input box
const hobbyInput = document.getElementById("hobby-input");
const addHobbyButton = document.getElementById("add-hobby-btn");

function addNewHobby() {
  const hobby = hobbyInput.value.trim();

  if (hobby === "") {
    alert("Please enter a hobby first!");
    return;
  }

  addHobbyCard(hobby);
  hobbyInput.value = "";
  hobbyInput.focus();
}

addHobbyButton.addEventListener("click", addNewHobby);

hobbyInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addNewHobby();
  }
});
