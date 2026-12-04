
// Contact form functionality
const form = document.querySelector("#contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const formMessage = document.querySelector("#formMessage");

        if (formMessage) {
            formMessage.textContent = "Thank you! Your message has been received.";
        }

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
