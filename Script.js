const navbar = document.getElementById("navbar");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const topBtn = document.getElementById("topBtn");
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formMessageStatus");

// Mobile navigation
menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Navbar + back-to-top button
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 25);
  topBtn.classList.toggle("show", window.scrollY > 500);
});

// Active navigation item
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-links a");

const updateActiveLink = () => {
  let current = "";

  sections.forEach(section => {
    const top = section.offsetTop - 180;

    if (window.scrollY >= top) {
      current = section.id;
    }
  });

  links.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
};

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

// Back to top
topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Contact form validation
form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("formName").value.trim();
  const email = document.getElementById("formEmail").value.trim();
  const message = document.getElementById("formMessage").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill in all fields.";
    formStatus.style.color = "#a33b36";
    return;
  }

  const validEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!validEmail) {
    formStatus.textContent = "Please enter a valid email address.";
    formStatus.style.color = "#a33b36";
    return;
  }

  const subject = encodeURIComponent(
    `Portfolio message from ${name}`
  );

  const body = encodeURIComponent(
    `${message}\n\nReply to: ${email}`
  );

  formStatus.textContent =
    "Message prepared — opening your email app.";

  formStatus.style.color = "#1d8b82";

  window.location.href =
    `mailto:prajaptismit28@gmail.com?subject=${subject}&body=${body}`;
});