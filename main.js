const projects = [
  {
    "title": "What is the internet?",
    "asset": "assignment-1"
  },
  {
    "title": "CSS Walk",
    "url": "https://yoot705ttt.github.io/css-walk/"
  },
  {
    "title": "Build a Recipe",
    "asset": "recipe"
  },
  {
    "title": "Recreate an Artwork Proposal",
    "asset": "artwork-proposal"
  },
  {
    "title": "Recreate an Artwork",
    "url": "https://yoot705ttt.github.io/ASSIGNMENT-5-mondrian-study/"
  },
  {
    "title": "Grid Recreation Proposal",
    "asset": "zine-proposal"
  },
  {
    "title": "Grid Recreation",
    "url": "https://yoot705ttt.github.io/exhibition_leah_linh-TJ/"
  },
  {
    "title": "Off the Clock",
    "url": "https://yoot705ttt.github.io/clock-inter/"
  },
  {
    "title": "Play It By Key",
    "url": "https://yoot705ttt.github.io/Sound-keyboard/"
  },
  {
    "title": "Use It Every Day",
    "url": "https://yoot705ttt.github.io/hand-archive/"
  }
];

function projectUrl(project) {
  if (project.url) return project.url;

  const asset = document.getElementById(project.asset);
  const binary = atob(asset.textContent.trim());
  const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], { type: asset.dataset.mime }));
}

const list = document.getElementById("projects");
projects.forEach((project, index) => {
  const item = document.createElement("li");
  item.style.setProperty("--progress", index / Math.max(projects.length - 1, 1));

  const link = document.createElement("a");
  link.href = projectUrl(project);
  link.textContent = project.title;

  item.append(link);
  list.append(item);
});
