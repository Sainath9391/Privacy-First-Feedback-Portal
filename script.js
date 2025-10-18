
        // DOM Elements
        const mobileMenu = document.querySelector('.mobile-menu');
        const navLinks = document.querySelector('.nav-links');
        const feedbackForm = document.getElementById('feedbackForm');
        const anonymousToggle = document.getElementById('anonymousToggle');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        
        // Initialize the application
        function init() {
            // Set up event listeners
            mobileMenu.addEventListener('click', toggleMobileMenu);
            feedbackForm.addEventListener('submit', handleFeedbackSubmit);
            anonymousToggle.addEventListener('change', handleAnonymousToggle);
            
            // Add scroll effect to navbar
            window.addEventListener('scroll', handleScroll);
            
            // Initialize stats animation
            animateStats();
        }

        // Toggle mobile menu
        function toggleMobileMenu() {
            navLinks.classList.toggle('active');
        }

        // Handle scroll effect on navbar
        function handleScroll() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.08)';
            }
        }

        // Handle feedback form submission
        function handleFeedbackSubmit(e) {
            e.preventDefault();
            
            const feedbackText = document.getElementById('feedback-text').value;
            const isAnonymous = anonymousToggle.checked;
            
            // Simple sentiment analysis
            const sentiment = analyzeSentiment(feedbackText);
            
            // Show success message
            alert('Thank you for your feedback! Your submission has been recorded ' + 
                  (isAnonymous ? 'anonymously.' : 'successfully.'));
            
            // Reset form
            feedbackForm.reset();
            handleAnonymousToggle(); // Reset name/email fields based on anonymous toggle
        }

        // Simple sentiment analysis
        function analyzeSentiment(text) {
            const positiveWords = ['great', 'excellent', 'good', 'awesome', 'love', 'amazing', 'fantastic', 'wonderful'];
            const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'worst', 'issue', 'problem', 'bug'];
            
            const lowerText = text.toLowerCase();
            let positiveCount = 0;
            let negativeCount = 0;
            
            positiveWords.forEach(word => {
                if (lowerText.includes(word)) positiveCount++;
            });
            
            negativeWords.forEach(word => {
                if (lowerText.includes(word)) negativeCount++;
            });
            
            if (positiveCount > negativeCount) return 'positive';
            if (negativeCount > positiveCount) return 'negative';
            return 'neutral';
        }

        // Handle anonymous toggle
        function handleAnonymousToggle() {
            if (anonymousToggle.checked) {
                nameInput.disabled = true;
                emailInput.disabled = true;
                nameInput.placeholder = 'Hidden in anonymous mode';
                emailInput.placeholder = 'Hidden in anonymous mode';
                nameInput.value = '';
                emailInput.value = '';
            } else {
                nameInput.disabled = false;
                emailInput.disabled = false;
                nameInput.placeholder = 'Your name';
                emailInput.placeholder = 'Your email';
            }
        }

        // Animate stats counter
        function animateStats() {
            const statNumbers = document.querySelectorAll('.stat-number');
            const statsSection = document.querySelector('.about');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        statNumbers.forEach(stat => {
                            const target = parseInt(stat.textContent);
                            let current = 0;
                            const increment = target / 50;
                            
                            const timer = setInterval(() => {
                                current += increment;
                                if (current >= target) {
                                    stat.textContent = target + (stat.textContent.includes('+') ? '+' : (stat.textContent.includes('%') ? '%' : ''));
                                    clearInterval(timer);
                                } else {
                                    stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : (stat.textContent.includes('%') ? '%' : ''));
                                }
                            }, 30);
                        });
                        
                        observer.unobserve(statsSection);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(statsSection);
        }

        // Initialize the app when DOM is loaded
        document.addEventListener('DOMContentLoaded', init);
