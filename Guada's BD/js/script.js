const links = document.querySelectorAll('.menu a');

links.forEach(link => link.addEventListener('click', () => {
    links.forEach(l => l.classList.remove('activo'));
    link.classList.add('activo');
}));