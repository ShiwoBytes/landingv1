
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Placeholder data
    const artWorks = [
        { src: 'img/1.jpg', category: 'digital' },
        { src: 'img/2.jpg', category: 'traditional' },
        { src: 'img/3.jpg', category: 'concept' },
        { src: 'img/4.jpg', category: 'digital' },
        { src: 'img/5.jpg', category: 'concept' },
        { src: 'img/6.jpg', category: 'digital' },
        { src: 'img/7.jpg', category: 'traditional' },
        { src: 'img/3.jpg', category: 'traditional' },
    ];

    const artists = [
        { name: 'Maria Else', photo: 'https://i.pinimg.com/736x/0f/93/3a/0f933a814a7033efd1b3384a2cac741d.jpg', bio: 'Artista digital con pasión por el futurismo.' },
        { name: 'Rex', photo: 'https://i.pinimg.com/736x/bc/a3/9a/bca39a63dc5c0ed8c0aea1db2e197396.jpg', bio: 'Ilustradora tradicional que explora la naturaleza.' },
        { name: 'Derate', photo: 'https://i.pinimg.com/736x/bd/ec/af/bdecaf879c2e9278a374af2f7be206db.jpg', bio: 'Creador de mundos y personajes de concept art.' },
    ];

    const testimonials = [
        { text: '¡Una galería increíble! Me encanta la selección de artistas.', author: 'Visitante Satisfecho' },
        { text: 'La mejor plataforma para descubrir nuevo talento.', author: 'Coleccionista de Arte' },
        { text: 'Navegación fluida y un diseño espectacular.', author: 'Diseñador Web' },
    ];

    // Populate gallery
    const imageGrid = document.querySelector('.image-grid');
    artWorks.forEach(art => {
        const item = document.createElement('div');
        item.className = `image-item ${art.category}`;
        item.innerHTML = `<img src="${art.src}" alt="${art.category} art">`;
        imageGrid.appendChild(item);
    });

    // Populate artists
    const artistProfiles = document.querySelector('.artist-profiles');
    artists.forEach(artist => {
        const profile = document.createElement('div');
        profile.className = 'artist-profile';
        profile.innerHTML = `
            <img src="${artist.photo}" alt="${artist.name}">
            <h3>${artist.name}</h3>
            <p>${artist.bio}</p>
        `;
        artistProfiles.appendChild(profile);
    });

    // Populate testimonials
    const testimonialSlider = document.querySelector('.testimonial-slider');
    testimonials.forEach(testimonial => {
        const slide = document.createElement('div');
        slide.className = 'testimonial-slide';
        slide.innerHTML = `
            <p>"${testimonial.text}"</p>
            <span>- ${testimonial.author}</span>
        `;
        testimonialSlider.appendChild(slide);
    });

    // Filter gallery
    const filterButtons = document.querySelectorAll('.filter-button');
    const imageItems = document.querySelectorAll('.image-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            imageItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.close-lightbox');

    imageGrid.addEventListener('click', e => {
        if (e.target.tagName === 'IMG') {
            lightbox.style.display = 'flex';
            lightboxImg.src = e.target.src;
        }
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    // Testimonial slider
    let slideIndex = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    
    function showSlides() {
        slides.forEach(slide => slide.classList.remove('active'));
        slideIndex++;
        if (slideIndex > slides.length) {slideIndex = 1}
        slides[slideIndex-1].classList.add('active');
        setTimeout(showSlides, 5000); // Change image every 5 seconds
    }

    showSlides();

    // Parallax effect
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const offset = window.pageYOffset;
        hero.style.backgroundPositionY = offset * 0.7 + 'px';
    });
});
