window.addEventListener('scroll', () => {
  const quotes = document.querySelectorAll('.quote');
  quotes.forEach(q => {
    const pos = q.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      q.style.transition = "0.6s";
      q.style.transform = "translateY(0)";
      q.style.opacity = "1";
    }
  });
});