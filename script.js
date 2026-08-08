// Smooth Scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// LOAD PROJECTS FROM DB
document.addEventListener("DOMContentLoaded", () => {
  fetch("http://localhost:5000/api/projects")
    .then(res => res.json())
    .then(projects => {
      const projectList = document.getElementById("project-list");
      projectList.innerHTML = ""; 
      
      projects.forEach(project => {
        const div = document.createElement("div");
        div.classList.add("project-card");

        // 👇👇 IDHU EXTRA SAFETY - http illa na # aakidum 👇👇
        let projectLink = project.link && project.link.trim() !== "" ? project.link : "#";
        if (projectLink !== "#" && !projectLink.startsWith("http")) {
            projectLink = "#"; // localhost:3000 maari irundha block pannidum
        }

        div.innerHTML = `
          <h2>${project.title}</h2>
          <p>${project.description}</p>
          <p><b>Tech:</b> ${project.tech.join(", ")}</p>
          <a href="${projectLink}" target="_blank" class="view-btn">View Project</a>
        `;
        projectList.appendChild(div);
      });
    })
    .catch(err => {
        console.log("Error:", err);
        document.getElementById("project-list").innerHTML = "<p>Server not running. Please start backend.</p>"
    });
});

// ADD NEW PROJECT FORM
document.getElementById('projectForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const projectStatus = document.getElementById('projectStatus');
    
    const newProject = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        tech: document.getElementById('tech').value.split(',').map(t => t.trim()), // space remove pannum
        link: document.getElementById('link').value
    };

    try {
        const res = await fetch('http://localhost:5000/api/projects', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newProject)
        });
        const data = await res.json();
        projectStatus.innerText = "Project Added Successfully! ✅";
        projectStatus.style.color = "green";
        document.getElementById('projectForm').reset();
        setTimeout(() => location.reload(), 1000);
    } catch (error) {
        projectStatus.innerText = "Error: Server not running";
        projectStatus.style.color = "red";
    }
});