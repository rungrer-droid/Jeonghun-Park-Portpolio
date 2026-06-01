document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Toggle Functionality
    const langToggle = document.getElementById('lang-toggle');
    const langLabels = document.querySelectorAll('.lang-label');
    const elementsToTranslate = document.querySelectorAll('[data-en][data-ko]');

    function switchLanguage(isEnglish) {
        // Update switcher labels class
        if (isEnglish) {
            langLabels[0].classList.remove('active'); // KO
            langLabels[1].classList.add('active');    // EN
            document.documentElement.lang = 'en';
        } else {
            langLabels[0].classList.add('active');    // KO
            langLabels[1].classList.remove('active'); // EN
            document.documentElement.lang = 'ko';
        }

        // Translate content
        elementsToTranslate.forEach(el => {
            const translation = isEnglish ? el.getAttribute('data-en') : el.getAttribute('data-ko');
            
            // Check if element has placeholders (like form inputs)
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else {
                // Keep inner icons or tags if any, or just update text
                const icon = el.querySelector('i');
                if (icon) {
                    el.innerHTML = translation + ' ';
                    el.appendChild(icon);
                } else {
                    el.textContent = translation;
                }
            }
        });
    }

    // Default language is English (Toggle checked = true)
    langToggle.addEventListener('change', (e) => {
        switchLanguage(e.target.checked);
    });

    // 2. Interactive Counter Animation (Zero-Error & Metrics)
    const metricsSection = document.querySelector('.hero-widget');
    const metricNums = document.querySelectorAll('.metric-num');
    let hasAnimated = false;

    function startCounterAnimation() {
        metricNums.forEach(num => {
            const target = parseFloat(num.getAttribute('data-target'));
            const decimals = num.getAttribute('data-decimals') ? parseInt(num.getAttribute('data-decimals')) : 0;
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);
                
                // Ease out cubic
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = easeProgress * target;

                num.textContent = currentValue.toFixed(decimals);

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    num.textContent = target.toFixed(decimals);
                }
            }
            requestAnimationFrame(updateCounter);
        });
    }

    // Trigger metrics counter when in view using Intersection Observer
    const observerOptions = {
        root: null,
        threshold: 0.3
    };

    const metricsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                startCounterAnimation();
                hasAnimated = true;
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (metricsSection) {
        metricsObserver.observe(metricsSection);
    }

    // 3. Mobile Navigation Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when a link is clicked on mobile
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // 4. Contact Form Submission simulation
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get current language status to show localized alert
        const isEnglish = langToggle.checked;
        const successTitle = isEnglish ? 'Message Sent Successfully!' : '메시지가 성공적으로 전송되었습니다!';
        const successText = isEnglish 
            ? 'Thank you for contacting me. I will reply to you as soon as possible via email.' 
            : '포트폴리오를 검토하고 메시지를 보내주셔서 감사합니다. 기재해주신 이메일로 곧 연락드리겠습니다.';

        // Fake network request delay
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = isEnglish ? 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>' : '보내는 중... <i class="fa-solid fa-spinner fa-spin"></i>';

        setTimeout(() => {
            // Show alert
            alert(`${successTitle}\n\n${successText}`);
            
            // Reset Form
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1200);
    });
});
