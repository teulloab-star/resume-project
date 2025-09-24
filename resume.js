let myName = "Tatiana";
let myEmail = "teub0307@oru.edu";
let title = "Student";
let experience = "Tutor, Class president, and Red Cross volunteer";
let education = "Oral Roberts University";
let skills = ["Drawing", "Painting", "Singing"];

document.getElementById("my-name").textContent = myName;
document.getElementById("my-email").textContent = myEmail;
document.getElementById("title").textContent = title;
document.getElementById("experience").textContent = experience;
document.getElementById("education").textContent = education;

let skillsList = document.createElement("ul");

for (let i = 0; i < skills.length; i++) {
    let li = document.createElement("li");
    li.textContent = skills[i];
    skillsList.appendChild(li);
}

let skillsSection = document.getElementById("skills");
skillsSection.textContent = "";
skillsSection.appendChild(skillsList);
