// Sample project data
let projects = [
    {
        id: 1,
        title: "Smart Garden Assistant",
        description: "An AI-powered device that monitors and cares for your plants automatically, ensuring they thrive with minimal effort.",
        category: "technology",
        creator: "Sarah Chen",
        goal: 25000,
        raised: 18750,
        backers: 342,
        daysLeft: 12,
        icon: "🌱",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        updates: [
            { date: "2026-01-10", text: "Prototype testing complete! We've successfully tested the moisture sensors and automated watering system." },
            { date: "2026-01-05", text: "Thank you for 300+ backers! Working on the mobile app interface design." }
        ]
    },
    {
        id: 2,
        title: "Artisan Coffee Table Book",
        description: "A stunning visual journey through the world's best coffee farms, featuring stories from farmers and baristas globally.",
        category: "art",
        creator: "Michael Torres",
        goal: 15000,
        raised: 21300,
        backers: 456,
        daysLeft: 8,
        icon: "📚",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        updates: [
            { date: "2026-01-12", text: "We hit 140% funding! Thank you all. Adding bonus chapter on Japanese coffee culture." },
            { date: "2026-01-08", text: "Photography is complete for 8 countries. Colombia shots are absolutely stunning!" }
        ]
    },
    {
        id: 3,
        title: "Minimalist Modular Furniture",
        description: "Sleek, adaptable furniture pieces that transform to fit your space. Perfect for urban living and small apartments.",
        category: "design",
        creator: "Emma Nielsen",
        goal: 40000,
        raised: 32400,
        backers: 278,
        daysLeft: 15,
        icon: "🛋️",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        updates: [
            { date: "2026-01-11", text: "Manufacturing partner confirmed! Production will begin next month." },
            { date: "2026-01-06", text: "New color options added based on your feedback: Charcoal and Sage Green." }
        ]
    },
    {
        id: 4,
        title: "Homemade Pasta Maker Pro",
        description: "Traditional Italian pasta-making made simple. This elegant machine brings authentic pasta to your kitchen counter.",
        category: "food",
        creator: "Giovanni Rossi",
        goal: 30000,
        raised: 8500,
        backers: 127,
        daysLeft: 22,
        icon: "🍝",
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        updates: [
            { date: "2026-01-09", text: "Working on instructional video series with Michelin-starred chef!" },
            { date: "2026-01-03", text: "Project launched! Thank you to our first 50 backers." }
        ]
    },
    {
        id: 5,
        title: "Eco-Friendly Phone Case",
        description: "100% biodegradable phone protection made from plant-based materials. Stylish, durable, and sustainable.",
        category: "technology",
        creator: "Alex Kumar",
        goal: 20000,
        raised: 27800,
        backers: 891,
        daysLeft: 5,
        icon: "📱",
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        updates: [
            { date: "2026-01-13", text: "Final 5 days! We're at 139% - stretch goal unlocked: Free screen protector for all backers!" },
            { date: "2026-01-07", text: "Partnering with ocean cleanup initiative - 5% of profits will go to removing plastic from oceans." }
        ]
    },
    {
        id: 6,
        title: "Documentary: Ocean Guardians",
        description: "Following marine conservationists protecting endangered species. An inspiring story of hope and determination.",
        category: "art",
        creator: "Lisa Park",
        goal: 50000,
        raised: 35600,
        backers: 523,
        daysLeft: 18,
        icon: "🎬",
        gradient: "linear-gradient(135deg, #3f5efb 0%, #fc466b 100%)",
        updates: [
            { date: "2026-01-12", text: "Filming complete in the Maldives! The footage is breathtaking." },
            { date: "2026-01-04", text: "Partnered with National Geographic photographer for underwater sequences." }
        ]
    }
];

let currentProjectId = null;

// Initialize
function init() {
    renderProjects(projects);
    setupCardFormatting();
}

// Render projects
function renderProjects(projectList) {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = '';

    projectList.forEach((project, index) => {
        const percentage = Math.round((project.raised / project.goal) * 100);
        
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.onclick = () => openProjectDetail(project.id);
        
        card.innerHTML = `
            <div class="project-image" style="background: ${project.gradient}">
                <span style="font-size: 4rem; z-index: 1;">${project.icon}</span>
                <div class="project-category">${capitalizeFirst(project.category)}</div>
            </div>
            <div class="project-content">
                <div class="project-creator">
                    <div class="creator-avatar">${getInitials(project.creator)}</div>
                    <span class="creator-name">${project.creator}</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${percentage}%"></div>
                    </div>
                    <div class="project-stats">
                        <div class="stat-item">
                            <span class="stat-value">$${formatNumber(project.raised)}</span>
                            <span class="stat-label-small">raised</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-value">${percentage}%</span>
                            <span class="stat-label-small">funded</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-value">${project.daysLeft}</span>
                            <span class="stat-label-small">days left</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Filter projects
function filterProjects(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const filtered = category === 'all' 
        ? projects 
        : projects.filter(p => p.category === category);
    
    renderProjects(filtered);
}



// Create project
function createProject(event) {
    event.preventDefault();
    
    const newProject = {
        id: projects.length + 1,
        title: document.getElementById('projectTitle').value,
        description: document.getElementById('projectDescription').value,
        category: document.getElementById('projectCategory').value,
        creator: document.getElementById('creatorName').value,
        goal: parseInt(document.getElementById('fundingGoal').value),
        raised: 0,
        backers: 0,
        daysLeft: parseInt(document.getElementById('campaignDuration').value),
        icon: getCategoryIcon(document.getElementById('projectCategory').value),
        gradient: getRandomGradient(),
        updates: [
            { date: new Date().toISOString().split('T')[0], text: "Project launched! Thank you for your support." }
        ]
    };

    projects.unshift(newProject);
    renderProjects(projects);
    closeModal('createModal');
    showSuccess('Project created successfully! 🎉');
    
    // Reset form
    event.target.reset();
}

// Open project detail
function openProjectDetail(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    currentProjectId = projectId;

    document.getElementById('modalProjectTitle').textContent = project.title;
    document.getElementById('modalProjectDescription').textContent = project.description;
    document.getElementById('modalCreatorName').textContent = project.creator;
    document.getElementById('modalCreatorAvatar').textContent = getInitials(project.creator);
    document.getElementById('modalProjectImage').textContent = project.icon;
    document.getElementById('modalProjectImage').style.background = project.gradient;

    const percentage = Math.round((project.raised / project.goal) * 100);
    document.getElementById('modalProgressFill').style.width = percentage + '%';
    document.getElementById('modalRaised').textContent = '$' + formatNumber(project.raised);
    document.getElementById('modalGoal').textContent = '$' + formatNumber(project.goal);
    document.getElementById('modalBackers').textContent = project.backers;
    document.getElementById('modalDays').textContent = project.daysLeft;

    // Render updates
    const updatesList = document.getElementById('updatesList');
    updatesList.innerHTML = project.updates.map(update => `
        <div class="update-item">
            <div class="update-date">${formatDate(update.date)}</div>
            <div class="update-text">${update.text}</div>
        </div>
    `).join('');

    document.getElementById('projectModal').classList.add('active');
}

// Process pledge
function processPledge() {
    const amount = document.getElementById('pledgeAmount').value;
    if (!amount || amount < 1) {
        alert('Please enter a valid pledge amount');
        return;
    }

    document.getElementById('paymentForm').style.display = 'block';
    document.getElementById('paymentForm').scrollIntoView({ behavior: 'smooth' });
}

// Process payment
function processPayment() {
    const amount = parseInt(document.getElementById('pledgeAmount').value);
    
    if (!amount) {
        alert('Please enter a pledge amount');
        return;
    }

    // Simulate payment processing
    const project = projects.find(p => p.id === currentProjectId);
    project.raised += amount;
    project.backers += 1;

    // Add thank you update
    project.updates.unshift({
        date: new Date().toISOString().split('T')[0],
        text: `Thank you to our newest backer for pledging $${amount}! We're now at $${formatNumber(project.raised)} raised.`
    });

    closeModal('projectModal');
    showSuccess(`Payment successful! You pledged $${amount} 🎉`);
    renderProjects(projects);

    // Reset payment form
    document.getElementById('pledgeAmount').value = '';
    document.getElementById('cardholderName').value = '';
    document.getElementById('cardNumber').value = '';
    document.getElementById('expiryDate').value = '';
    document.getElementById('cvv').value = '';
}

// Select payment method
function selectPaymentMethod(element) {
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
}



// Scroll to projects
function scrollToProjects() {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
}

// Setup card formatting
function setupCardFormatting() {
    const cardNumber = document.getElementById('cardNumber');
    const expiryDate = document.getElementById('expiryDate');
    
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    if (expiryDate) {
        expiryDate.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
}

// Utility functions
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function getCategoryIcon(category) {
    const icons = {
        technology: '💻',
        design: '✨',
        art: '🎨',
        food: '🍴',
        film: '🎬',
        music: '🎵'
    };
    return icons[category] || '🚀';
}

function getRandomGradient() {
    const gradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #3f5efb 0%, #fc466b 100%)'
    ];
    return gradients[Math.floor(Math.random() * gradients.length)];
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}



// Initialize on load
window.onload = init;