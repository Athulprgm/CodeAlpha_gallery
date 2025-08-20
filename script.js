
    
        const galleryData = [
            {
                src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
                title: "Contemplation",
                description: "A thoughtful moment captured in time",
                category: "portrait"
            },
            {
                src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
                title: "Misty Forest",
                description: "Early morning fog in the ancient woodland",
                category: "nature"
            },
            {
                src: "https://images.unsplash.com/photos/body-of-water-near-high-rise-buildings-during-golden-hour-7F6OTqgYhIo",
                title: "Urban Geometry",
                description: "Architectural lines and patterns in the city",
                category: "urban"
            },
            {
                src: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
                title: "Silent Companion",
                description: "A loyal friend in monochrome",
                category: "portrait"
            },
            {
                src: "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
                title: "City Lights",
                description: "Urban landscape illuminated at dusk",
                category: "urban"
            },
            {
                src: "https://images.unsplash.com/photo-1504870712357-65ea720d6078?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
                title: "Seaside Serenity",
                description: "Tranquil waters meeting the horizon",
                category: "nature"
            },
            {
                src: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
                title: "Abstract Forms",
                description: "Shapes and shadows interplay",
                category: "abstract"
            },
            {
                src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
                title: "Mountain Majesty",
                description: "Snow-capped peaks under dramatic skies",
                category: "nature"
            },
            {
                src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
                title: "Night Life",
                description: "Cityscape transformed after dark",
                category: "urban"
            }
        ];

        // DOM Elements
        const galleryGrid = document.querySelector('.gallery-grid');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const lightbox = document.querySelector('.lightbox');
        const lightboxImg = document.querySelector('.lightbox-img');
        const lightboxCaption = document.querySelector('.lightbox-caption');
        const closeBtn = document.querySelector('.close-btn');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');

       
        let currentImageIndex = 0;


        function initGallery() {
            generateGalleryItems();
            setupEventListeners();
        }

       
        function generateGalleryItems() {
            galleryGrid.innerHTML = '';
            
            galleryData.forEach((image, index) => {
                const figure = document.createElement('figure');
                figure.className = `gallery-item ${image.category}`;
                figure.dataset.index = index;
                
                figure.innerHTML = `
                    <img src="${image.src}" alt="${image.title}" class="gallery-img">
                    <figcaption>
                        <div class="image-title">${image.title}</div>
                        <div class="image-desc">${image.description}</div>
                    </figcaption>
                `;
                
                galleryGrid.appendChild(figure);
            });
        }

        function setupEventListeners() {
   
            filterBtns.forEach(btn => {
                btn.addEventListener('click', filterGallery);
            });
    
            document.querySelectorAll('.gallery-item').forEach(item => {
                item.addEventListener('click', openLightbox);
            });
            
           
            closeBtn.addEventListener('click', closeLightbox);
            prevBtn.addEventListener('click', navigateLightbox.bind(null, 'prev'));
            nextBtn.addEventListener('click', navigateLightbox.bind(null, 'next'));
            
  
            document.addEventListener('keydown', handleKeyboardNav);
            
            
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) closeLightbox();
            });
        }

        function filterGallery() {
            const filter = this.dataset.filter;
            
     
            filterBtns.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            
            document.querySelectorAll('.gallery-item').forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }

       
        function openLightbox() {
            currentImageIndex = parseInt(this.dataset.index);
            updateLightboxImage();
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden'; 
        }

        function closeLightbox() {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto'; 
        }

    
        function navigateLightbox(direction) {
            if (direction === 'prev') {
                currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
            } else {
                currentImageIndex = (currentImageIndex + 1) % galleryData.length;
            }
            
            updateLightboxImage();
        }

        
        function updateLightboxImage() {
            const image = galleryData[currentImageIndex];
            lightboxImg.src = image.src;
            lightboxCaption.innerHTML = `<strong>${image.title}</strong>: ${image.description}`;
        }

      
        function handleKeyboardNav(e) {
            if (lightbox.style.display === 'flex') {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') navigateLightbox('prev');
                if (e.key === 'ArrowRight') navigateLightbox('next');
            }
        }

      
        document.addEventListener('DOMContentLoaded', initGallery);
