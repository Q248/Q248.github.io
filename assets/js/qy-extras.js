document.addEventListener("DOMContentLoaded", function () {
  // 1. Back link at the top left of blog posts, projects and protocols
  var path = window.location.pathname;
  var back = null;
  if (/^\/blog\/\d{4}\/[^\/]+\/?$/.test(path)) back = { href: "/blog/", text: "Notes" };
  else if (/^\/projects\/[^\/]+\/?$/.test(path)) back = { href: "/projects/", text: "Projects" };
  else if (/^\/protocols\/[^\/]+\/?$/.test(path)) back = { href: "/protocols/", text: "Protocols" };
  var header = document.querySelector(".post .post-header");
  if (back && header) {
    var a = document.createElement("a");
    a.className = "qy-back";
    a.href = back.href;
    a.innerHTML = '<i class="fa-solid fa-arrow-left"></i> ' + back.text;
    header.parentNode.insertBefore(a, header);
  }

  // 2. Click a publication title to open or close its abstract
  document.querySelectorAll(".publications .title").forEach(function (title) {
    var btn = title.parentElement.querySelector("a.abstract");
    if (!btn) return;
    title.classList.add("qy-clickable");
    title.addEventListener("click", function () { btn.click(); });
  });
});