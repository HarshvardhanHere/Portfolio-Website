document.addEventListener('DOMContentLoaded', () => {
    initActiveLinkHighlight();
    initGalleryInteraction();
});

/**
 * Highlights the sidebar navigation link corresponding to the currently visible section.
 */
function initActiveLinkHighlight() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-item[href^="#"]'); // Only hash-based links

    const observerOptions = {
        root: null, // viewport
        threshold: 0.3, // 30% of section must be visible
        rootMargin: "-10% 0px -50% 0px" // Adjust detection zone
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from hash-based links only
                navLinks.forEach(link => link.classList.remove('active'));

                // Add active class to the corresponding link
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-item[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/**
 * Toggles the sidebar visibility on mobile.
 */
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

/**
 * Enables smooth scrolling for anchor links.
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            // Close sidebar on mobile when a link is clicked
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth <= 768 && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }

            if (targetSection) {
                // Scroll the window
                window.scrollTo({
                    top: targetSection.offsetTop,
                    behavior: 'smooth'
                });

                // Update URL hash without jumping
                history.pushState(null, null, targetId);
            }
        });
    });
}

/**
 * Initializes the advanced gallery hover interaction.
 */
function initGalleryInteraction() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const preview = document.getElementById('gallery-preview');
    const previewImg = preview ? preview.querySelector('img') : null;
    const previewCaption = preview ? preview.querySelector('.preview-caption') : null;
    const closeBtn = preview ? preview.querySelector('.close-btn') : null;
    const galleryGrid = document.querySelector('.gallery-grid');
    const body = document.body;

    if (!galleryItems.length || !preview) return;

    let isLocked = false;

    // Function to close preview
    const closePreview = () => {
        isLocked = false;
        preview.classList.remove('active');
        if (galleryGrid) galleryGrid.classList.remove('blurred');
        body.classList.remove('preview-active');
    };

    // Close button click
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent bubbling
            closePreview();
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isLocked) {
            closePreview();
        }
    });

    galleryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent bubbling

            const img = item.querySelector('img');
            const caption = item.querySelector('.gallery-caption');
            
            if (img && previewImg) {
                previewImg.src = img.src;
            }
            if (caption && previewCaption) {
                previewCaption.textContent = caption.textContent;
            }

            // Open the view (implicitly locked until closed)
            isLocked = true;
            preview.classList.add('active');
            if (galleryGrid) galleryGrid.classList.add('blurred');
            body.classList.add('preview-active');
        });
    });
}
