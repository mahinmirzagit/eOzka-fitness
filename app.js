// eOzka Fitness - Core Application Architecture & Interaction Engine

document.addEventListener('DOMContentLoaded', () => {
    
    /* -------------------------------------------------------------
       1. Tab Layout Switching Engine
       ------------------------------------------------------------- */
    
    const navTabButtons = document.querySelectorAll('.nav-tab-btn');
    const viewportPanels = document.querySelectorAll('.viewport-panel');
    
    function switchTab(tabId) {
        // 1. Update Navigation Buttons Active State
        navTabButtons.forEach(btn => {
            if (btn.getAttribute('data-tab') === tabId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // 2. Toggle Viewport Panel Visibility
        viewportPanels.forEach(panel => {
            if (panel.id === `tab-panel-${tabId}`) {
                panel.classList.add('active');
            } else {
                panel.classList.remove('active');
            }
        });
        
        // 3. Scroll window to top smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // 4. Update browser URL hash (optional, keeps UI in sync)
        if (history.pushState) {
            history.pushState(null, null, `#${tabId}`);
        } else {
            location.hash = `#${tabId}`;
        }
    }

    // Set up click handlers on main navbar tabs
    navTabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Set up click handlers for general tab-trigger buttons (CTAs on home, footer links, etc.)
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.tab-trigger') || e.target.closest('.footer-tab-trigger');
        if (trigger) {
            const targetTab = trigger.getAttribute('data-target');
            if (targetTab) {
                switchTab(targetTab);
            }
        }
    });

    // Handle initial hash navigation if user loads with hash (e.g. index.html#trainers)
    const initialHash = window.location.hash.substring(1);
    const validTabs = ['home', 'gallery', 'trainers', 'reviews', 'contact'];
    if (initialHash && validTabs.includes(initialHash)) {
        switchTab(initialHash);
    }


    /* -------------------------------------------------------------
       2. Visual Input Focus Engine (Floating Labels)
       ------------------------------------------------------------- */
    
    const formInputs = document.querySelectorAll('.form-input');

    function checkInputValue(input) {
        if (input.value.trim() !== '') {
            input.classList.add('has-value');
        } else {
            input.classList.remove('has-value');
        }
    }

    formInputs.forEach(input => {
        // Run initial check for auto-completed fields
        setTimeout(() => checkInputValue(input), 100);

        input.addEventListener('focus', () => {
            input.classList.add('has-value');
        });

        input.addEventListener('blur', () => {
            checkInputValue(input);
        });

        input.addEventListener('input', () => {
            checkInputValue(input);
        });
    });


    /* -------------------------------------------------------------
       3. Interactive Community Review Engine
       ------------------------------------------------------------- */
    
    const seededReviews = [
        {
            name: "Dr. Alistair Sterling",
            comment: "The biomechanical alignments on the custom plate-loaded machines are outstanding. As an exercise scientist, I highly appreciate eOzka's commitment to optimal strength profiles.",
            time: "Reviewed yesterday",
            isAnonymous: false
        },
        {
            name: "Anonymous Athlete",
            comment: "Absolute privacy and pristine equipment. The real-time capacity management has been flawless—I have never had to wait for space or recovery lounge access.",
            time: "Left 4 hours ago",
            isAnonymous: true
        },
        {
            name: "Sofia Chen",
            comment: "Integrating the eOzka biometric data stack into our executive wellness suite has been a massive success. The physical facility and scientific coaching team are second to none.",
            time: "Left 3 days ago",
            isAnonymous: false
        }
    ];

    const reviewsFeed = document.getElementById('reviews-feed');
    const reviewForm = document.getElementById('review-submit-form');

    // Helper function to create a review card DOM element
    createReviewCard = (name, comment, timeText, isAnon) => {
        const card = document.createElement('div');
        card.className = 'review-card';

        const cardHeader = document.createElement('div');
        cardHeader.className = 'review-card-header';

        const identity = document.createElement('div');
        identity.className = 'reviewer-identity';

        const nameElement = document.createElement('span');
        nameElement.className = 'reviewer-name';
        
        if (isAnon) {
            nameElement.classList.add('anonymous');
            nameElement.textContent = "Anonymous Athlete";
        } else {
            nameElement.textContent = name;
            
            const badge = document.createElement('span');
            badge.className = 'verified-badge';
            badge.innerHTML = '<i class="fa-solid fa-square-check"></i> Verified Member';
            identity.appendChild(nameElement);
            identity.appendChild(badge);
        }

        if (isAnon) {
            identity.appendChild(nameElement);
        }

        const timeElement = document.createElement('span');
        timeElement.className = 'review-time';
        timeElement.textContent = timeText;

        cardHeader.appendChild(identity);
        cardHeader.appendChild(timeElement);

        const commentElement = document.createElement('p');
        commentElement.className = 'review-comment-text';
        commentElement.textContent = comment;

        card.appendChild(cardHeader);
        card.appendChild(commentElement);

        return card;
    };

    // Initialize Feed with Seeded Data
    if (reviewsFeed) {
        seededReviews.forEach(review => {
            const card = createReviewCard(review.name, review.comment, review.time, review.isAnonymous);
            reviewsFeed.appendChild(card);
        });
    }

    // Submit Handler
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('review-name');
            const commentInput = document.getElementById('review-comment');
            const anonymousCheckbox = document.getElementById('review-anonymous');

            const nameValue = nameInput.value.trim();
            const commentValue = commentInput.value.trim();
            const isAnon = anonymousCheckbox.checked || nameValue === '';

            if (commentValue === '') return;

            // Generate review card
            const reviewCard = createReviewCard(isAnon ? '' : nameValue, commentValue, "Just now", isAnon);

            // Prepend card to top of the stack
            if (reviewsFeed) {
                reviewsFeed.prepend(reviewCard);
                reviewsFeed.scrollTop = 0; // scroll feed to top to show new review
            }

            // Clear inputs and reset floating label status
            reviewForm.reset();
            formInputs.forEach(input => {
                if (input.closest('#review-submit-form')) {
                    checkInputValue(input);
                }
            });
        });
    }


    /* -------------------------------------------------------------
       4. Contact Form Submission (Micro-Interaction)
       ------------------------------------------------------------- */
    
    const contactForm = document.getElementById('contact-inquiry-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Show premium submission state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Transmitting request...';
            submitBtn.style.backgroundColor = 'var(--text-muted)';
            submitBtn.style.color = 'var(--bg-dark)';
            
            setTimeout(() => {
                submitBtn.textContent = 'Request Transmitted';
                submitBtn.style.backgroundColor = '#5cba74'; // Elegant Success Green
                submitBtn.style.color = '#ffffff';
                submitBtn.style.boxShadow = '0 0 15px rgba(92, 186, 116, 0.4)';
                
                // Alert confirmation or subtext
                const infoText = document.createElement('p');
                infoText.className = 'form-instructions text-center';
                infoText.style.color = '#5cba74';
                infoText.style.marginTop = '16px';
                infoText.style.fontWeight = '500';
                infoText.textContent = 'Thank you. An accounts specialist will connect via secure line within 2 hours.';
                contactForm.appendChild(infoText);
                
                contactForm.reset();
                formInputs.forEach(input => {
                    if (input.closest('#contact-inquiry-form')) {
                        checkInputValue(input);
                    }
                });
                
                // Reset button back to primary state after 5 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    submitBtn.removeAttribute('style');
                    infoText.remove();
                }, 5000);
            }, 1200);
        });
    }

});
