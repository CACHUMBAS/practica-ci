export function Section(title) {
  const section = document.createElement("section");
  const heading = document.createElement("h2");

  heading.textContent = title;
  section.append(heading);

  return section;
}
