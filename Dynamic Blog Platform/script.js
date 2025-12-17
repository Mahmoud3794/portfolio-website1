// Dynamic Blog Platform Script

// Sample data for demonstration
let posts = JSON.parse(localStorage.getItem('posts')) || [
    { id: 1, title: 'Welcome to Our Blog', content: 'This is the first post on our dynamic blog platform.' },
    { id: 2, title: 'Modern Web Design', content: 'Exploring the latest trends in web design and user experience.' }
];

let isLoggedIn = false;

// DOM Elements
const loginSection = document.getElementById('login-section');
const feedSection = document.getElementById('feed-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginForm = document.getElementById('login-form');
const postForm = document.getElementById('post-form');
const postsContainer = document.getElementById('posts-container');
const dashboardPosts = document.getElementById('dashboard-posts');
const loginMessage = document.getElementById('login-message');

// Navigation
document.getElementById('login-btn').addEventListener('click', () => showSection(loginSection));
document.getElementById('feed-btn').addEventListener('click', () => showSection(feedSection));
document.getElementById('dashboard-btn').addEventListener('click', () => {
    if (isLoggedIn) {
        showSection(dashboardSection);
    } else {
        showSection(loginSection);
        loginMessage.textContent = 'Please login to access the dashboard.';
    }
});

// Show specific section
function showSection(sectionToShow) {
    [loginSection, feedSection, dashboardSection].forEach(section => {
        section.classList.add('hidden');
    });
    sectionToShow.classList.remove('hidden');
}

// Login functionality
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Simple login simulation (in a real app, this would be server-side)
    if (username && password) {
        isLoggedIn = true;
        loginMessage.textContent = 'Login successful!';
        loginMessage.style.color = '#28a745'; // Green for success
        showSection(feedSection);
        renderPosts();
    } else {
        loginMessage.textContent = 'Invalid credentials. Please try again.';
        loginMessage.style.color = '#dc3545'; // Red for error
    }
});

// Render posts in feed
function renderPosts() {
    postsContainer.innerHTML = '';
    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post';
        postElement.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
        `;
        postsContainer.appendChild(postElement);
    });
}

// Add new post (dashboard)
postForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isLoggedIn) return;

    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;

    const newPost = {
        id: Date.now(),
        title,
        content
    };

    posts.push(newPost);
    savePosts();
    renderDashboardPosts();
    postForm.reset();
});

// Render posts in dashboard
function renderDashboardPosts() {
    dashboardPosts.innerHTML = '';
    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post';
        postElement.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button onclick="deletePost(${post.id})">Delete</button>
        `;
        dashboardPosts.appendChild(postElement);
    });
}

// Delete post
function deletePost(id) {
    posts = posts.filter(post => post.id !== id);
    savePosts();
    renderDashboardPosts();
    renderPosts();
}

// Save posts to localStorage
function savePosts() {
    localStorage.setItem('posts', JSON.stringify(posts));
}

// Initialize
renderPosts();
renderDashboardPosts();
