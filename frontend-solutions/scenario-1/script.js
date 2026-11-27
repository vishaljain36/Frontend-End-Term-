const tiles = document.querySelectorAll('.tile');
const lightbox = document.getElementById('lightbox');
const bigTile = document.getElementById('bigTile');
const closeButton = document.getElementById('close');
let activeTile = null;


for (const tile of tiles) {
    tile.addEventListener('click', function () {
        activeTile = tile;
        bigTile.textContent = tile.textContent;
        bigTile.style.background = tile.style.background;
        lightbox.classList.remove('hidden');
        closeButton.focus();
    });
}

function closeLightbox() {
    lightbox.classList.add('hidden');
    if (activeTile) {
        activeTile.focus();
        activeTile = null;
    }
}

closeButton.addEventListener('click', closeLightbox);


lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});


document.addEventListener('keydown', function (event) {
    if (!lightbox.classList.contains('hidden')) {
        if (event.key === 'Escape') {
            closeLightbox();
        } else if (event.key === 'Tab') {
            event.preventDefault();
            closeButton.focus();
        }
    }
});
