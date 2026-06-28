export function scrollToSection(idOrHref: string) {
  const id = idOrHref.replace("#", "");
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
