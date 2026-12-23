const { categories, dishes } = window.familyMenu;
const categoryNav = document.querySelector("#categories");
const menu = document.querySelector("#menu");

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const navLinks = element("div", null, "category-links");
let renderedImages = 0;

for (const [index, category] of categories.entries()) {
  const anchor = element("a");
  anchor.href = `#${category.id}`;
  const icon = element("span", null, "category-icon");
  icon.style.setProperty("--icon-offset", `${-42 * index}px`);
  icon.setAttribute("aria-hidden", "true");
  anchor.append(icon, category.name);
  navLinks.append(anchor);

  const section = element("section", null, "section");
  section.id = category.id;
  section.tabIndex = -1;
  const heading = element("h2", category.name);
  heading.id = `${category.id}-title`;
  section.setAttribute("aria-labelledby", heading.id);
  section.append(heading);

  const items = dishes.filter((dish) => dish.category === category.id);
  if (items.length === 0) {
    section.classList.add("empty");
    section.append(element("p", "暂无菜品"));
  } else {
    const grid = element("ul", null, "dishes");
    for (const dish of items) {
      const card = element("li", null, "dish");
      const image = element("img");
      image.src = dish.image;
      image.alt = dish.alt;
      image.width = 720;
      image.height = 540;
      image.decoding = "async";
      if (renderedImages++ >= 4) image.loading = "lazy";
      card.append(image, element("h3", dish.name));
      grid.append(card);
    }
    section.append(grid);
  }
  menu.append(section);
}
categoryNav.append(navLinks);

function selectFromHash() {
  const id = location.hash.slice(1);
  const current = categories.some((category) => category.id === id) ? id : categories[0].id;
  for (const anchor of navLinks.children) {
    if (anchor.hash === `#${current}`) {
      anchor.setAttribute("aria-current", "location");
    } else {
      anchor.removeAttribute("aria-current");
    }
  }
}
window.addEventListener("hashchange", selectFromHash);
selectFromHash();
const initialSection = document.getElementById(location.hash.slice(1));
if (initialSection?.classList.contains("section")) {
  requestAnimationFrame(() => initialSection.scrollIntoView());
}
