document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal-hidden');
        observer.observe(section);
    });

    // 2. Dynamic Greeting for Homepage
    const welcomeSubtext = document.querySelector('header p');
    if (welcomeSubtext && (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/'))) {
        const hours = new Date().getHours();
        let greeting;
        if (hours < 12) greeting = "Good Morning! Empowering Minds, Shaping Futures.";
        else if (hours < 17) greeting = "Good Afternoon! Empowering Minds, Shaping Futures.";
        else greeting = "Good Evening! Empowering Minds, Shaping Futures.";
        welcomeSubtext.innerText = greeting;
    }

    // 3. Simple Contact Form Interaction
    const submitBtn = document.querySelector('button');
    if (submitBtn && window.location.pathname.includes('contact.html')) {
        submitBtn.addEventListener('click', () => {
            const nameInput = document.querySelector('input[placeholder="Your Name"]');
            const msgInput = document.querySelector('textarea[placeholder="Your Message"]');
            
            if (nameInput.value.trim() === "" || msgInput.value.trim() === "") {
                alert("Please fill in both name and message fields.");
            } else {
                alert(`Thank you, ${nameInput.value}! Your message has been sent successfully.`);
                nameInput.value = "";
                msgInput.value = "";
            }
        });
    }

    // 4. Smooth Scrolling for navigation links and Active Link Highlighting
    const navLinks = document.querySelectorAll('nav a');
    const currentPathname = window.location.pathname;
    const currentPage = currentPathname.substring(currentPathname.lastIndexOf('/') + 1); // e.g., "index.html" or "about.html"

    navLinks.forEach(link => {
        link.style.transition = "0.3s"; // Keep existing transition

        const linkPage = link.getAttribute('href'); // e.g., "index.html" or "about.html"

        // Special handling for index.html vs. root path
        if ((currentPage === '' || currentPage === 'index.html') && linkPage === 'index.html') {
            link.classList.add('active');
        } else if (currentPage === linkPage && currentPage !== '') { // For all other pages, ensure not root
            link.classList.add('active');
        }
    });
});