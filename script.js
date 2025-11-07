function generateResume() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const skills = document.getElementById("skills").value.split(",");
  const exp = document.getElementById("experience").value.trim();

  const resume = `
    <h1>${name || "Your Name"}</h1>
    <p><strong>Email:</strong> ${email || "your.email@example.com"}</p>
    <h3>Skills</h3>
    <ul>${skills.filter(s => s.trim()).map(s => `<li>${s.trim()}</li>`).join("") || "<li>No skills added</li>"}</ul>
    <h3>Experience</h3>
    <p>${exp || "No experience details provided."}</p>
  `;
  
  document.getElementById("resumePreview").innerHTML = resume;
}
