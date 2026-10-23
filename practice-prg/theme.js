// Theme Switcher Utility Script
function toggleTheme() {
    const body = document.body;
    const button = document.getElementById('theme-toggle');
    
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    if (button) {
        button.innerHTML = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
}

// Run before render to avoid flash of light theme if dark theme was saved
(function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark-theme');
    }
})();

// Update button state and apply body class after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const button = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        if (button) button.innerHTML = '☀️ Light Mode';
    } else {
        if (button) button.innerHTML = '🌙 Dark Mode';
    }
});
