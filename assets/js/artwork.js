document.querySelectorAll('[data-artwork]').forEach((image) => {
    const showMissingPath = () => {
        const placeholder = document.createElement('p');
        placeholder.className = 'documentation__image-missing';
        placeholder.textContent = 'Missing artwork: ' + image.getAttribute('src');
        image.replaceWith(placeholder);
    };

    image.addEventListener('error', showMissingPath, { once: true });
    if (image.complete && image.naturalWidth === 0) {
        showMissingPath();
    }
});
