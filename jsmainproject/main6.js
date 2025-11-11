const toggleBtn = document.getElementById('toggleBtn');
const body = document.body;

// Load saved mode from LocalStorage
const savedMode = localStorage.getItem('theme');
if (savedMode === 'dark') {
    body.classList.add('dark-mode');
    toggleBtn.textContent = '☀️ Enable Light Mode';
}

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️ Enable Light Mode';
        localStorage.setItem('theme', 'dark');
    } else {
        toggleBtn.textContent = '🌙 Enable Dark Mode';
        localStorage.setItem('theme', 'light');
    }
});