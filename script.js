// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

// Current filter
let currentFilter = 'All';

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    setupContactForm();
});

// Load projects from API
async function loadProjects() {
    try {
        const response = await fetch(`${API_BASE_URL}/projects`);
        
        if (!response.ok) {
            throw new Error('Failed to load projects');
        }
        
        const projects = await response.json();
        displayProjects(projects);
    } catch (error) {
        console.error('Error loading projects:', error);
        document.getElementById('projectsGrid').innerHTML = 
            '<div class="loading" style="grid-column: 1/-1;">Failed to load projects. Make sure the backend server is running.</div>';
    }
}

// Display projects
function displayProjects(projects) {
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (!projects || projects.length === 0) {
        projectsGrid.innerHTML = '<div class="loading" style="grid-column: 1/-1;">No projects found.</div>';
        return;
    }

    // Filter projects based on current filter
    const filteredProjects = currentFilter === 'All' 
        ? projects 
        : projects.filter(p => p.category === currentFilter);

    projectsGrid.innerHTML = filteredProjects.map(project => `
        <div class="project-card">
            <div class="project-header">${project.icon || '💼'}</div>
            <div class="project-content">
                <span class="project-category">${project.category}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="${project.link || '#'}" class="project-link" target="_blank">
                    View Details →
                </a>
            </div>
        </div>
    `).join('');
}

// Filter projects
function filterProjects(category) {
    currentFilter = category;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.trim() === category) {
            btn.classList.add('active');
        }
    });
    
    loadProjects();
}

// Setup contact form
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            await submitContactForm(formData);
        });
    }
}

// Submit contact form
async function submitContactForm(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        const messageDiv = document.getElementById('formMessage');
        
        if (response.ok) {
            messageDiv.textContent = 'Message sent successfully! I will get back to you soon.';
            messageDiv.classList.add('show', 'success');
            messageDiv.classList.remove('error');
            document.getElementById('contactForm').reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                messageDiv.classList.remove('show');
            }, 5000);
        } else {
            messageDiv.textContent = data.message || 'Failed to send message. Please try again.';
            messageDiv.classList.add('show', 'error');
            messageDiv.classList.remove('success');
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        const messageDiv = document.getElementById('formMessage');
        messageDiv.textContent = 'Error sending message. Make sure the backend server is running.';
        messageDiv.classList.add('show', 'error');
        messageDiv.classList.remove('success');
    }
}

// Scroll to section
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
