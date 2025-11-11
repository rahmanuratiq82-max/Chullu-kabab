document.addEventListener('DOMContentLoaded', () => {
    // AOS Library ko start karne ke liye (animations ke liye)
    AOS.init({
        duration: 1000, // Animation kitni der tak chale
        once: true,      // Animation sirf aik baar ho ya har baar jab section screen par aaye
    });

    // Hamburger menu ko chalane ke liye
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active'); // Hamburger icon ko change kare
            navMenu.classList.toggle('active');   // Mobile menu ko show/hide kare
        });

        // Jab koi navigation link click ho toh menu close ho jaye
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Review Slider ko chalane ke liye
    let slideIndex = 1;
    const slides = document.getElementsByClassName("review-slide");
    const dots = document.getElementsByClassName("dot");

    // Aik khaas slide dikhane ke liye function
    function showSlides(n) {
        if (!slides || !dots || slides.length === 0) return; // Agar slides na milen toh bahar nikal jao

        if (n > slides.length) {
            slideIndex = 1; // Agar last slide se aage jaye toh pehli slide par wapis
        }
        if (n < 1) {
            slideIndex = slides.length; // Agar pehli slide se peeche jaye toh last slide par wapis
        }

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none"; // Sab slides ko hide karo
        }
        for (let i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", ""); // Sab dots se 'active' class hatao
        }

        slides[slideIndex - 1].style.display = "block"; // Current slide ko show karo
        dots[slideIndex - 1].className += " active";     // Current dot ko 'active' banao
    }

    // Pehli slide ko initialize karo
    showSlides(slideIndex);

    // Dot navigation ke liye event listeners
    if (dots.length > 0) {
        Array.from(dots).forEach((dot, index) => {
            dot.onclick = () => showSlides(slideIndex = index + 1);
        });
    }

    // Slideshow ko automatically chalane ke liye
    setInterval(() => {
        slideIndex++;
        showSlides(slideIndex);
    }, 5000); // Har 5 seconds mein slide change karo
});