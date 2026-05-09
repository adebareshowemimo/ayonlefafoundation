document.addEventListener('DOMContentLoaded', () => {
    
    // --- Smooth Scrolling for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Gallery Data (Images & Videos) ---
    // Using actual re-uploaded assets
    const galleryItems = [
        {
            type: 'image',
            src: 'assets/images/gallery-1.png',
            thumb: 'assets/images/gallery-1.png',
            caption: 'High Chief Atanda Oladehinde Showemimo'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-2.png',
            thumb: 'assets/images/gallery-2.png',
            caption: 'Ayonlenfa Heritage'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-3.png',
            thumb: 'assets/images/gallery-3.png',
            caption: 'Yoruba Cultural Legacy'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-4.png',
            thumb: 'assets/images/gallery-4.png',
            caption: 'Ifa Tradition and Ancestral Wisdom'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-5.png',
            thumb: 'assets/images/gallery-5.png',
            caption: 'Family and Community Memory'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-6.png',
            thumb: 'assets/images/gallery-6.png',
            caption: 'Preserving Yoruba Ancestral Heritage'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-7.png',
            thumb: 'assets/images/gallery-7.png',
            caption: 'Egungun and Cultural Performance Documentation'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-8.png',
            thumb: 'assets/images/gallery-8.png',
            caption: 'Ifa Rituals and Ceremonies'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-9.png',
            thumb: 'assets/images/gallery-9.png',
            caption: 'High Chief Ayonlenfa'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-10.png',
            thumb: 'assets/images/gallery-10.png',
            caption: 'Ancestral Connections'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-11.jpeg',
            thumb: 'assets/images/gallery-11.jpeg',
            caption: 'Yoruba Traditional Ceremony'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-12.jpeg',
            thumb: 'assets/images/gallery-12.jpeg',
            caption: 'Cultural Custodian'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-13.jpeg',
            thumb: 'assets/images/gallery-13.jpeg',
            caption: 'Ifa Heritage Performance'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-14.jpeg',
            thumb: 'assets/images/gallery-14.jpeg',
            caption: 'Community Gathering'
        },
        {
            type: 'image',
            src: 'assets/images/gallery-15.jpeg',
            thumb: 'assets/images/gallery-15.jpeg',
            caption: 'Preserving the Ancestral Legacy'
        }
    ];

    // --- Populate Gallery ---
    const galleryGrid = document.getElementById('gallery-grid');
    
    galleryItems.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = `gallery-item`;
        itemDiv.setAttribute('data-index', index);
        
        let mediaHtml = `<img src="${item.thumb}" alt="${item.caption}" loading="lazy">`;
        
        // Add play icon overlay if it's a video
        let playIconHtml = item.type === 'video' ? `<div class="play-icon"></div>` : '';

        itemDiv.innerHTML = `
            ${mediaHtml}
            ${playIconHtml}
            <div class="gallery-overlay">
                <p>${item.caption}</p>
            </div>
        `;
        
        itemDiv.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(itemDiv);
    });

    // --- Lightbox Logic ---
    const lightbox = document.getElementById('lightbox');
    const lightboxMediaContainer = document.getElementById('lightbox-media');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const btnClose = document.getElementById('lightbox-close');
    const btnPrev = document.getElementById('lightbox-prev');
    const btnNext = document.getElementById('lightbox-next');
    
    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Clear content to stop video playback
        setTimeout(() => {
            lightboxMediaContainer.innerHTML = '';
        }, 300); // Wait for fade out transition
    }

    function updateLightboxContent() {
        const item = galleryItems[currentIndex];
        
        // Clear previous content
        lightboxMediaContainer.innerHTML = '';
        
        if (item.type === 'video') {
            const video = document.createElement('video');
            video.src = item.src;
            video.controls = true;
            video.autoplay = true;
            video.setAttribute('playsinline', '');
            lightboxMediaContainer.appendChild(video);
        } else {
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = item.caption;
            lightboxMediaContainer.appendChild(img);
        }
        
        lightboxCaption.textContent = item.caption;
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        updateLightboxContent();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxContent();
    }

    // Event Listeners for Lightbox
    btnClose.addEventListener('click', closeLightbox);
    btnNext.addEventListener('click', showNext);
    btnPrev.addEventListener('click', showPrev);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content-container')) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
});