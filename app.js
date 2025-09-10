const sidebar = document.querySelector('.sidebar');
const show_sidebar = document.getElementById('show_sidebar');
const close_sidebar = document.getElementById('close_sidebar');

show_sidebar.addEventListener('click', function () {
    sidebar.classList.add('active');
})

close_sidebar.addEventListener('click', function () {
    sidebar.classList.remove('active');
});

