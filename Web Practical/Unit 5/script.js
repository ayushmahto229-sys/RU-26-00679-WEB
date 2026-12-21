const topbar = document.getElementById("topbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
    topbar.classList.toggle("scrolled", window.scrollY > 20);
});

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
});

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navItems.forEach((item) => {
                    item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
                });
            }
        });
    },
    { rootMargin: "-40% 0px -55%", threshold: 0 }
);

sections.forEach((section) => sectionObserver.observe(section));

fetch("student.json")
    .then((response) => {
        if (!response.ok) {
            throw new Error(`Could not load student.json (${response.status})`);
        }
        return response.json();
    })
    .then((student) => {
        document.getElementById("studentName").textContent = student.name;
        document.getElementById("studentRole").textContent = student.role;
        document.getElementById("studentDescription").textContent = student.description;
        document.getElementById("studentStatus").textContent = student.status;
        document.getElementById("aboutText").textContent = student.about;
        document.getElementById("yearMetric").textContent = student.academicYear;
        document.getElementById("skillMetric").textContent = `${student.skills.length}+`;

        document.getElementById("emailText").textContent = student.email;
        document.getElementById("emailLink").href = `mailto:${student.email}`;
        document.getElementById("githubLink").href = student.github;
        document.getElementById("linkedinLink").href = student.linkedin;

        const focusList = document.getElementById("focusList");
        student.currentFocus.forEach((item) => {
            const listItem = document.createElement("li");
            listItem.textContent = item;
            focusList.appendChild(listItem);
        });

        const educationTimeline = document.getElementById("educationTimeline");
        student.education.forEach((item) => {
            const article = document.createElement("article");
            article.className = "timeline-item reveal";

            const year = document.createElement("span");
            year.className = "timeline-year";
            year.textContent = item.year;

            const details = document.createElement("div");
            const title = document.createElement("h3");
            title.textContent = item.title;
            const description = document.createElement("p");
            description.textContent = item.description;

            details.append(title, description);
            article.append(year, details);
            educationTimeline.appendChild(article);
            revealObserver.observe(article);
        });

        const skillsGrid = document.getElementById("skillsGrid");
        student.skills.forEach((skill, index) => {
            const article = document.createElement("article");
            article.className = "skill-card reveal";

            const number = document.createElement("span");
            number.className = "skill-number";
            number.textContent = String(index + 1).padStart(2, "0");

            const title = document.createElement("h3");
            title.textContent = skill.name;

            const description = document.createElement("p");
            description.textContent = skill.description;

            article.append(number, title, description);
            skillsGrid.appendChild(article);
            revealObserver.observe(article);
        });
    })
    .catch((error) => {
        console.error(error);
    });

document.getElementById("currentYear").textContent = new Date().getFullYear();
