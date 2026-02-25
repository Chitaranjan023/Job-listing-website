
// ===== JOB DATA =====
const jobs = [
  { id:1, title:"Frontend Developer", company:"Tech Solutions", location:"Bangalore", category:"IT", experience:"2-4 Years" },
  { id:2, title:"Backend Developer", company:"InnovateX", location:"Hyderabad", category:"IT", experience:"5+ Years" },
  { id:3, title:"Marketing Executive", company:"MarketPro", location:"Delhi", category:"Marketing", experience:"1-3 Years" },
  { id:4, title:"HR Manager", company:"PeopleFirst", location:"Mumbai", category:"HR", experience:"5+ Years" },
  { id:5, title:"Financial Analyst", company:"FinCorp", location:"Bangalore", category:"Finance", experience:"2-4 Years" },
  { id:6, title:"UI/UX Designer", company:"DesignHub", location:"Hyderabad", category:"IT", experience:"1-3 Years" }
];

document.addEventListener("DOMContentLoaded", function () {

    const applyButtons = document.querySelectorAll(".apply-btn");

    applyButtons.forEach(button => {
        button.addEventListener("click", function () {
            alert("Application Submitted Successfully!");
        });
    });

});

// ===== DISPLAY JOBS =====
function displayJobs(jobList) {
  const container = document.getElementById("jobsContainer");
  container.innerHTML = "";

  if (jobList.length === 0) {
    container.innerHTML = "<p>No jobs found.</p>";
    return;
  }

  jobList.forEach(job => {
    const card = document.createElement("div");
    card.classList.add("job-card");

    card.innerHTML = `
      <div class="job-title">${job.title}</div>
      <div class="company">${job.company}</div>
      <div class="job-info"><strong>Location:</strong> ${job.location}</div>
      <div class="job-info"><strong>Category:</strong> ${job.category}</div>
      <div class="job-info"><strong>Experience:</strong> ${job.experience}</div>
      <button class="apply-btn">Apply Now</button>
    `;

    container.appendChild(card);
  });
}

// ===== FILTER JOBS =====
function filterJobs() {
  const title = document.getElementById("titleFilter").value.toLowerCase();
  const location = document.getElementById("locationFilter").value;
  const category = document.getElementById("categoryFilter").value;
  const experience = document.getElementById("experienceFilter").value;

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(title) &&
    (location === "" || job.location === location) &&
    (category === "" || job.category === category) &&
    (experience === "" || job.experience === experience)
  );

  displayJobs(filtered);
}

// ===== RESET FILTERS =====
function resetFilters() {
  document.getElementById("titleFilter").value = "";
  document.getElementById("locationFilter").value = "";
  document.getElementById("categoryFilter").value = "";
  document.getElementById("experienceFilter").value = "";
  displayJobs(jobs);
}

// ===== EVENT LISTENERS =====
document.getElementById("titleFilter").addEventListener("input", filterJobs);
document.getElementById("locationFilter").addEventListener("change", filterJobs);
document.getElementById("categoryFilter").addEventListener("change", filterJobs);
document.getElementById("experienceFilter").addEventListener("change", filterJobs);
document.getElementById("resetBtn").addEventListener("click", resetFilters);

// ===== INITIAL LOAD =====
displayJobs(jobs);
