const studentCard = document.getElementById("studentCard");
const academicYear = document.getElementById("academicYear");

const currentYear = new Date().getFullYear();
academicYear.textContent = currentYear;

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    studentCard.addEventListener("mousemove", (event) => {
        const bounds = studentCard.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        studentCard.style.transform =
            `perspective(1200px) rotateY(${x * 4}deg) rotateX(${y * -4}deg) translateY(-5px)`;
    });

    studentCard.addEventListener("mouseleave", () => {
        studentCard.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
    });
}
