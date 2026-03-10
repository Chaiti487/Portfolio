// ── Custom Cursor ──
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursor-ring");

let mouseX = 0,
  mouseY = 0;
let ringX = 0,
  ringY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + "px";
  cursor.style.top = mouseY + "px";
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + "px";
  ring.style.top = ringY + "px";
  requestAnimationFrame(animateRing);
}
animateRing();

// Cursor expand on interactables
document
  .querySelectorAll("a, button, .coding-card, .project-card, .skill-card")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.style.width = "20px";
      cursor.style.height = "20px";
      ring.style.width = "56px";
      ring.style.height = "56px";
      ring.style.opacity = "0.3";
    });
    el.addEventListener("mouseleave", () => {
      cursor.style.width = "12px";
      cursor.style.height = "12px";
      ring.style.width = "36px";
      ring.style.height = "36px";
      ring.style.opacity = "0.6";
    });
  });

// ── Scroll Reveal ──
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, entry.target.dataset.delay || 0);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.dataset.delay = (i % 4) * 80;
  observer.observe(el);
});

// ── Typing Effect for Hero Role ──
const roles = [
  "Full Stack Developer",
  "AI/ML Enthusiast",
  "Competitive Coder",
  "Open Source Contributor",
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const roleEl = document.getElementById("typed-role");

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    roleEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeRole, 1800);
      return;
    }
  } else {
    roleEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 45 : 80);
}

typeRole();

// ── Nav Active State ──
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) current = section.getAttribute("id");
  });

  navLinks.forEach((link) => {
    link.style.color = "";
    if (link.getAttribute("href") === "#" + current) {
      link.style.color = "var(--accent)";
    }
  });

  // Nav background on scroll
  const nav = document.querySelector("nav");
  if (scrollY > 60) {
    nav.style.background = "rgba(10,10,15,0.95)";
  } else {
    nav.style.background = "rgba(10,10,15,0.75)";
  }
});

// ── Animated Counters for Stats ──
function animateCounter(el, target, duration = 1500) {
  const isFloat = target % 1 !== 0;
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = start + (target - start) * eased;
    el.textContent = isFloat
      ? value.toFixed(2)
      : Math.floor(value) + (target >= 400 ? "+" : "");
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll("[data-count]");
        counters.forEach((counter) => {
          const val = parseFloat(counter.dataset.count);
          animateCounter(counter, val);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

const statsEl = document.querySelector(".hero-stats");
if (statsEl) statsObserver.observe(statsEl);

// ── Skill Card Hover Effect (subtle glow) ──
document.querySelectorAll(".skill-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(200,245,66,0.05), var(--card) 60%)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.background = "";
  });
});

// ── Smooth anchor scroll ──
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ── Photo upload hint ──
const photoUpload = document.getElementById("photo-upload");
if (photoUpload) {
  photoUpload.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const imgs = document.querySelectorAll(".user-photo");
        imgs.forEach((img) => {
          img.src = ev.target.result;
          img.style.display = "block";
          img.nextElementSibling &&
            (img.nextElementSibling.style.display = "none");
        });
      };
      reader.readAsDataURL(file);
    }
  });
}
