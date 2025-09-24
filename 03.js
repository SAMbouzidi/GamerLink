// لما يضغط المستخدم على زر Discover More
document.getElementById("discover-btn").addEventListener("click", function(e) {
  e.preventDefault(); // يمنع الرابط من التصرف كـ href
  document.getElementById("footer").scrollIntoView({
    behavior: "smooth" // سكرول ناعم
  });
});

// بعد 2.5 ثانية نبدل للصفحة
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("intro").style.display = "none";
    document.getElementById("main-content").style.display = "block";
  }, 2500);
});
window.addEventListener("load", () => {
  setTimeout(() => {
    const intro = document.getElementById("intro");
    intro.classList.add("fade-out");
    setTimeout(() => {
      intro.style.display = "none";
      document.getElementById("main-content").style.display = "block";
    }, 1000); // نفس مدة fadeOut
  }, 2500);
});
