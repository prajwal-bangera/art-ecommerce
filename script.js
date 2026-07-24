// Initialize Lenis for buttery smooth, slow page scrolling
const lenis = new Lenis({
    duration: 2.5, // 2.5 seconds duration for a VERY slow and luxurious feel
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth standard easing
    smooth: true,
});

// Sync Lenis with GSAP ScrollTrigger
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0, 0);
} else {
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
}

document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.getElementById('menu-icon');
    const mobileSidebar = document.getElementById('mobile-sidebar');
    const closeSidebar = document.getElementById('close-sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const header = document.getElementById('header');

    if (menuIcon && mobileSidebar) {
        menuIcon.addEventListener('click', () => {
            mobileSidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        closeSidebar.addEventListener('click', () => {
            mobileSidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        sidebarOverlay.addEventListener('click', () => {
            mobileSidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close sidebar when a mobile link is clicked
        const mobileLinks = document.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileSidebar.classList.remove('active');
                sidebarOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Handle header transparency on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Scroll Animations using IntersectionObserver
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-anim').forEach(el => observer.observe(el));

    // GSAP Animation to drag "Yuktii" from banner to About section
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Run after a short delay to ensure layout is complete
        setTimeout(() => {
            const bannerWord = document.getElementById('banner-yuktii');
            const aboutWord = document.getElementById('about-yuktii');

            if (bannerWord && aboutWord) {
                const bannerRect = bannerWord.getBoundingClientRect();
                const aboutRect = aboutWord.getBoundingClientRect();

                // Calculate distance between the two words using bottom to align baselines
                const deltaX = aboutRect.left - bannerRect.left;
                const deltaY = aboutRect.bottom - bannerRect.bottom;
                
                // Calculate scale difference
                const scale = aboutRect.width / bannerRect.width;
                
                // Animate the banner word down to the about section word
                gsap.to(bannerWord, {
                    x: deltaX,
                    y: deltaY,
                    scale: scale,
                    transformOrigin: "left bottom",
                    scrollTrigger: {
                        trigger: ".about-section",
                        start: "top bottom", 
                        end: "top 20%",
                        scrub: 1, 
                    }
                });
            }
        }, 500);
    }

    // Force banner video to loop exactly at 2 seconds
    const bannerVideo = document.querySelector('.banner-video');
    if (bannerVideo) {
        bannerVideo.addEventListener('timeupdate', () => {
            if (bannerVideo.currentTime >= 2) {
                bannerVideo.currentTime = 0;
                bannerVideo.play();
            }
        });
    }

    // Shop Slider Logic
    const sliderTrack = document.getElementById('shop-slider-track');
    if (sliderTrack) {
        let currentSlide = 0;
        const totalSlides = 3;
        
        setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            // 3 slides means each slide takes 33.333% of the track width
            // To move 1 slide, translate by -(currentSlide * 33.333)%
            sliderTrack.style.transform = `translateX(-${currentSlide * 33.33333}%)`;
        }, 4000);
    }

    // Card Image Auto-Slider Logic
    const cardTracks = document.querySelectorAll('.card-slider-track');
    cardTracks.forEach((track, index) => {
        let currentSlide = 0;
        const totalSlides = 3;
        
        // Stagger the start time by 500ms (0.5 seconds) per card
        setTimeout(() => {
            setInterval(() => {
                currentSlide = (currentSlide + 1) % totalSlides;
                // Slide by exactly 33.333% of the track (which is 1 image width)
                track.style.transform = `translateX(-${currentSlide * 33.33333}%)`;
            }, 3000); // Slide smoothly every 3 seconds
        }, index * 500);
    });

    // Sticky Socials Animation Logic
    const stickySocials = document.querySelector('.sticky-socials');
    window.addEventListener('scroll', () => {
        // Show after scrolling past 300px (approx past the banner text)
        if (window.scrollY > 300) {
            stickySocials.classList.add('visible');
        } else {
            stickySocials.classList.remove('visible');
        }
    });

    // Wishlist Toggle Logic & Big Heart Animation
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            
            if (this.classList.contains('active')) {
                icon.classList.remove('fa-regular');
                icon.classList.add('fa-solid');
                
                // Big Heart Pop Animation
                const heartAnim = document.createElement('i');
                heartAnim.className = 'fa-solid fa-heart floating-heart';
                this.parentElement.appendChild(heartAnim);
                setTimeout(() => heartAnim.remove(), 1000);
            } else {
                icon.classList.remove('fa-solid');
                icon.classList.add('fa-regular');
            }
        });
    });

    // Real Cart Logic using LocalStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountEl = document.querySelector('.cart-count');
    const headerCartIcon = document.getElementById('header-cart-icon');
    
    function updateCartCount() {
        let totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        if (cartCountEl) {
            cartCountEl.textContent = totalQty;
            if (totalQty > 0) cartCountEl.classList.add('active');
            else cartCountEl.classList.remove('active');
        }
    }
    updateCartCount();

    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();

            let title = "Artwork";
            let price = "0";
            let imgSrc = "image.png";
            let id = "item-" + Date.now();
            let artist = "Yuktii";

            // If it's a product card on Originals page or Index
            const originalCard = this.closest('.original-card') || this.closest('.card');
            if (originalCard) {
                const titleEl = originalCard.querySelector('.card-title') || originalCard.querySelector('h2') || originalCard.querySelector('h3');
                const priceEl = originalCard.querySelector('.discount-price') || originalCard.querySelector('.card-price') || originalCard.querySelector('.price');
                const imgEl = originalCard.querySelector('img');
                
                if (titleEl) title = titleEl.textContent.trim();
                if (priceEl) price = priceEl.textContent.trim().replace(/[^0-9.]/g, ''); 
                if (imgEl) imgSrc = imgEl.src;
                id = title.replace(/\s+/g, '-').toLowerCase();
            } 
            // If it's the product detail page
            else if (document.getElementById('detail-title')) {
                title = document.getElementById('detail-title').textContent.trim();
                price = document.getElementById('detail-price').textContent.trim().replace(/[^0-9.]/g, '');
                imgSrc = document.getElementById('main-product-img').src;
                id = title.replace(/\s+/g, '-').toLowerCase();
            }

            // Save to cart array
            const existing = cart.find(i => i.id === id);
            if (existing) {
                existing.qty += 1;
            } else {
                // Default price if parsing failed
                let parsedPrice = parseFloat(price);
                if (isNaN(parsedPrice) || parsedPrice === 0) parsedPrice = 12500; // fallback mock price
                cart.push({ id, title, price: parsedPrice, imgSrc, artist, qty: 1 });
            }
            localStorage.setItem('cart', JSON.stringify(cart));

            const btnRect = this.getBoundingClientRect();
            const cartRect = headerCartIcon.getBoundingClientRect();
            
            // Create flying item
            const flyingItem = document.createElement('div');
            flyingItem.className = 'flying-item';
            flyingItem.textContent = '+1'; // Add visible text to the flying bubble
            
            // Start at button center
            flyingItem.style.left = (btnRect.left + btnRect.width / 2 - 17.5) + 'px'; 
            flyingItem.style.top = (btnRect.top + btnRect.height / 2 - 17.5) + 'px';
            document.body.appendChild(flyingItem);
            
            // Trigger animation
            requestAnimationFrame(() => {
                const deltaX = (cartRect.left + cartRect.width / 2) - (btnRect.left + btnRect.width / 2);
                const deltaY = (cartRect.top + cartRect.height / 2) - (btnRect.top + btnRect.height / 2);
                
                // Remove scale and opacity to keep it fully visible and large the whole way
                flyingItem.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.6)`;
            });
            
            // Increment cart count after animation 
            setTimeout(() => {
                flyingItem.remove();
                updateCartCount();
                
                // Jiggle cart icon
                headerCartIcon.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    headerCartIcon.style.transform = 'scale(1)';
                }, 200);
            }, 1500);
        });
    });

    // Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links li a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Add offset so it highlights a bit before you hit the exact top
            if (scrollY >= (sectionTop - 300)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });

    // Custom Slow Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#more' || targetId === '#cart') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                
                const headerOffset = 100; // Account for the sticky header
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 1500; // 1.5 seconds for a beautifully slow, smooth scroll
                let start = null;

                window.requestAnimationFrame(function step(timestamp) {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    
                    // EaseInOutQuad for a smooth start and stop
                    const easeInOut = progress < duration / 2 
                        ? 2 * progress * progress / (duration * duration) 
                        : -1 + (4 - 2 * progress / duration) * progress / duration;
                    
                    window.scrollTo(0, startPosition + distance * easeInOut);
                    
                    if (progress < duration) {
                        window.requestAnimationFrame(step);
                    } else {
                        window.scrollTo(0, targetPosition);
                    }
                });
            }
        });
    });
});

// Live Search Functionality
const storefrontProducts = [
    { name: 'Golden Bloom', price: '₹35,000', image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80', url: 'product-detail.html?id=1' },
    { name: 'Midnight Sun', price: '₹25,000', image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80', url: 'product-detail.html?id=2' },
    { name: 'Serenity', price: '₹40,000', image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80', url: 'product-detail.html?id=3' },
    { name: 'Eternal Wave', price: '₹22,000', image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80', url: 'product-detail.html?id=4' },
    { name: 'Golden Horizon Canvas', price: '₹45,000', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80', url: 'product-detail.html?id=5' },
    { name: 'Monochrome Whisper', price: '₹18,500', image: 'https://images.unsplash.com/photo-1549887552-cb1071d3e5ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80', url: 'product-detail.html?id=6' }
];

document.addEventListener('DOMContentLoaded', () => {
    const searchContainers = document.querySelectorAll('.header-search');
    searchContainers.forEach(container => {
        const input = container.querySelector('input');
        if (!input) return;
        
        const dropdown = document.createElement('div');
        dropdown.className = 'search-dropdown';
        container.appendChild(dropdown);
        
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (query.length < 1) {
                dropdown.classList.remove('active');
                return;
            }
            
            const results = storefrontProducts.filter(p => p.name.toLowerCase().includes(query));
            
            dropdown.innerHTML = '';
            if (results.length === 0) {
                dropdown.innerHTML = '<div class="search-no-results">No products found</div>';
            } else {
                results.forEach(product => {
                    const item = document.createElement('a');
                    item.href = product.url;
                    item.className = 'search-result-item';
                    item.innerHTML = `<img src="${product.image}" class="search-result-img" alt="${product.name}"><div class="search-result-info"><h4>${product.name}</h4><p>${product.price}</p></div>`;
                    dropdown.appendChild(item);
                });
            }
            dropdown.classList.add('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!container.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    });

    // Coming Soon Modal Logic
    let comingSoonModal = document.getElementById('coming-soon-modal');
    
    // Create the modal dynamically if it doesn't exist so it works on all pages
    if (!comingSoonModal) {
        comingSoonModal = document.createElement('div');
        comingSoonModal.className = 'coming-soon-modal-overlay';
        comingSoonModal.id = 'coming-soon-modal';
        comingSoonModal.innerHTML = `
            <div class="coming-soon-modal-content">
                <h2 style="font-family: 'Dancing Script', cursive; font-size: 3rem; margin-bottom: 0.5rem;">Coming Soon</h2>
                <p style="font-family: 'Google Sans', sans-serif; font-size: 1.2rem;">Prints will be available shortly. Stay tuned!</p>
            </div>
        `;
        document.body.appendChild(comingSoonModal);
    }

    const printsLinks = document.querySelectorAll('a[href*="gallery"]');

    if (comingSoonModal) {
        let timeoutId;

        printsLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent scrolling to #gallery
                comingSoonModal.classList.add('active');
                
                // Clear any existing timeout
                clearTimeout(timeoutId);
                
                // Auto close after 2 seconds
                timeoutId = setTimeout(() => {
                    comingSoonModal.classList.remove('active');
                }, 2000);
            });
        });

        // Close when clicking outside the modal content
        comingSoonModal.addEventListener('click', (e) => {
            if (e.target === comingSoonModal) {
                comingSoonModal.classList.remove('active');
                clearTimeout(timeoutId);
            }
        });
    }
});
