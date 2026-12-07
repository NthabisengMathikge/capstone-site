

// Contact form functionality
const form = document.querySelector("#contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        const formMessage = document.querySelector("#formMessage");

        if (name.length < 2) {
            formMessage.textContent = "Please enter a valid name.";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            formMessage.textContent = "Please enter a valid email address.";
            return;
        }

        if (message.length < 10) {
            formMessage.textContent = "Your message must be at least 10 characters.";
            return;
        }

        formMessage.textContent =
            "Thank you! Your message has been received.";

        form.reset();
    });
}


// Project grid functionality
const projects = [
    {
        title: "My Bio Page",
        description: "A personal webpage introducing myself, my skills and my goals."
    },
    {
        title: "Capstone Website",
        description: "A multi-page website built using HTML, CSS and JavaScript."
    },
    {
        title: "My Learning Journey",
        description: "Developing my skills in system development and web design."
    }
];

const projectsGrid = document.querySelector("#projectsGrid");

if (projectsGrid) {
    projects.forEach(function(project) {
        const projectCard = document.createElement("div");
        projectCard.classList.add("project-card");

        const projectTitle = document.createElement("h3");
        projectTitle.textContent = project.title;

        const projectDescription = document.createElement("p");
        projectDescription.textContent = project.description;

        projectCard.appendChild(projectTitle);
        projectCard.appendChild(projectDescription);

        projectsGrid.appendChild(projectCard);
    });
}


// Dark Mode Toggle Functionality
const themeToggle = document.querySelector("#themeToggle");

if (themeToggle) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "Light Mode";
    }

    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            themeToggle.textContent = "Light Mode";
        } else {
            localStorage.setItem("theme", "light");
            themeToggle.textContent = "Dark Mode";
        }
    });
}
