const themeToggle = document.getElementById('themeToggle');


function updateButton() {
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
}


try {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark');
    }
} catch (error) {

}
updateButton();


themeToggle.addEventListener('click', function () {
    const isDark = document.body.classList.toggle('dark');
    updateButton();
    try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (error) {

    }
});
