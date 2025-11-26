// Utility functions to create card components in plain JS

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function Card(additionalClass = "") {
  const card = document.createElement("div");
  card.className = cn("bg-white dark:bg-gray-900 rounded-lg p-4 shadow", additionalClass);
  return card;
}

export function CardHeader(additionalClass = "") {
  const header = document.createElement("div");
  header.className = cn("flex justify-between items-center mb-2", additionalClass);
  header.dataset.slot = "card-header"; // optional slot
  return header;
}

export function CardTitle(title = "", additionalClass = "") {
  const h3 = document.createElement("h3");
  h3.className = cn("text-lg font-bold", additionalClass);
  h3.textContent = title;
  return h3;
}

export function CardContent(additionalClass = "") {
  const content = document.createElement("div");
  content.className = cn("mt-2", additionalClass);
  return content;
}
