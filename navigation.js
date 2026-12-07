const pageNavigation = document.querySelector("[data-page-nav]");
const currentPath = window.location.pathname.replace(/\/$/, "/index.html");

if (pageNavigation) {
  const pageLinks = pageNavigation.querySelectorAll('a[href$=".html"]:not(.brand)');

  for (const link of pageLinks) {
    const isCurrentPage = link.pathname === currentPath;
    link.classList.toggle("active", isCurrentPage);

    if (isCurrentPage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}
