// 1. Mock Job Data
const jobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "TechFlow",
        logo: "https://cdn-icons-png.flaticon.com/512/732/732212.png",
        type: "Full Time",
        location: "Remote",
        tags: ["React", "CSS", "Junior"],
        description: "We are looking for a passionate Frontend Developer to join our team. You will be responsible for building high-quality user interfaces using React and Tailwind CSS. <br><br><strong>Responsibilities:</strong><ul><li>Develop new features</li><li>Optimize application speed</li><li>Collaborate with designers</li></ul>",
        posted: "2 days ago"
    },
    {
        id: 2,
        title: "Backend Engineer",
        company: "ServerSide Inc",
        logo: "https://cdn-icons-png.flaticon.com/512/919/919825.png",
        type: "Full Time",
        location: "New York, USA",
        tags: ["Node.js", "MongoDB", "Senior"],
        description: "Join our backend team to scale our API services. Experience with microservices and AWS is a huge plus.",
        posted: "5 hours ago"
    },
    {
        id: 3,
        title: "UI/UX Designer",
        company: "Creative Studio",
        logo: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
        type: "Contract",
        location: "Remote",
        tags: ["Figma", "Design", "Mid-Level"],
        description: "We need a creative eye to redesign our mobile application. You should have a strong portfolio in mobile design.",
        posted: "1 day ago"
    },
    {
        id: 4,
        title: "Full Stack Developer",
        company: "StartUp X",
        logo: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
        type: "Part Time",
        location: "London, UK",
        tags: ["MERN", "JavaScript", "Startup"],
        description: "Looking for a jack-of-all-trades to help us build our MVP. Flexible hours.",
        posted: "3 days ago"
    }
];

const jobList = document.getElementById('job-list');
const jobDetails = document.getElementById('job-details');
const searchInput = document.getElementById('search-input');
const checkboxes = document.querySelectorAll('input[type="checkbox"]');

// 2. Initial Render
renderJobs(jobs);
// Automatically select first job
if(jobs.length > 0) showJobDetails(jobs[0].id);

// 3. Render List Function
function renderJobs(data) {
    jobList.innerHTML = '';
    data.forEach(job => {
        const div = document.createElement('div');
        div.classList.add('job-card');
        div.dataset.id = job.id;
        div.innerHTML = `
            <h4>${job.title}</h4>
            <p class="company">${job.company} • ${job.location}</p>
            <div class="tags">
                <span class="tag">${job.type}</span>
                ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <p style="font-size: 0.8rem; color: #9ca3af; margin-top: 10px;">${job.posted}</p>
        `;
        
        div.addEventListener('click', () => {
            document.querySelectorAll('.job-card').forEach(c => c.classList.remove('active'));
            div.classList.add('active');
            showJobDetails(job.id);
        });

        jobList.appendChild(div);
    });
}

// 4. Show Details Function
function showJobDetails(id) {
    const job = jobs.find(j => j.id === id);
    
    jobDetails.innerHTML = `
        <div class="details-header">
            <div style="display:flex; align-items:center;">
                <img src="${job.logo}" alt="Logo">
                <div class="title-section">
                    <h2>${job.title}</h2>
                    <p>${job.company} • ${job.location}</p>
                </div>
            </div>
            <button class="apply-btn" onclick="apply(this)">Apply Now</button>
        </div>
        <div class="job-desc">
            <h3>About the job</h3>
            <p>${job.description}</p>
            <h3>Requirements</h3>
            <ul>
                <li>3+ years of experience</li>
                <li>Strong communication skills</li>
                <li>Passion for technology</li>
            </ul>
        </div>
    `;
}

// 5. Apply Button Logic
window.apply = function(btn) {
    btn.innerText = "Applied!";
    btn.classList.add('applied');
}

// 6. Search & Filter Logic
function filterJobs() {
    const searchTerm = searchInput.value.toLowerCase();
    const checkedTypes = Array.from(checkboxes)
        .filter(c => c.checked)
        .map(c => c.value);

    const filtered = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm) || 
                              job.company.toLowerCase().includes(searchTerm) ||
                              job.tags.some(tag => tag.toLowerCase().includes(searchTerm));
        const matchesType = checkedTypes.includes(job.type);
        return matchesSearch && matchesType;
    });

    renderJobs(filtered);
}

searchInput.addEventListener('input', filterJobs);
checkboxes.forEach(c => c.addEventListener('change', filterJobs));