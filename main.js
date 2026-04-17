document.addEventListener('DOMContentLoaded', () => {

    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    if (slides.length > 0) {
        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        setInterval(nextSlide, 5000);
    }

});


const nav = document.querySelector('.navbar');
const heroSection = document.querySelector('.hero');

if (nav && heroSection) {
    window.addEventListener('scroll', () => {
        const heroHeight = heroSection.offsetHeight;

        if (window.scrollY > heroHeight) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}


const btnReadMore = document.querySelector('.btn-read-more');
const moreText = document.querySelector('.more-text');

if (btnReadMore && moreText) {
    btnReadMore.addEventListener('click', () => {
        moreText.classList.toggle('show');
        btnReadMore.textContent =
            moreText.classList.contains('show') ? 'Ler menos' : 'Ler mais';
    });
}


    function openModal(src) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("imgFull");
    modal.style.display = "flex";
    modalImg.src = src;
    }

    function closeModal() {
        document.getElementById("imageModal").style.display = "none";
    }

    if (window.location.hash) {
        history.replaceState(null, null, window.location.pathname);
    }


   
const courseModal = document.getElementById('courseDetailsModal');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');

function openCourseModal(titulo, texto) {
    modalTitle.innerText = titulo;
    modalContent.innerHTML = texto; 
    courseModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; 
}

function closeCourseModal() {
    courseModal.style.display = 'none';
    document.body.style.overflow = 'auto'; 
}


window.onclick = function(event) {
    if (event.target == courseModal) {
        closeCourseModal();
    }
}

const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

if (slides.length > 1) {
    function nextSlide() {
        slides[currentSlide].classList.remove('active');

        currentSlide = (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add('active');
    }

    setInterval(nextSlide, 5000);
}


const menuBtn = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const overlay = document.querySelector('.menu-overlay');

if (menuBtn && navLinks && overlay) {

    function closeMenu() {
        menuBtn.classList.remove('active');
        navLinks.classList.remove('active');
        overlay.classList.remove('active');
    }

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', closeMenu);

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

const track = document.querySelector('.carousel-track');
const btnPrev = document.querySelector('.carousel-btn.prev');
const btnNext = document.querySelector('.carousel-btn.next');

if (track && btnPrev && btnNext) {
    const card = track.querySelector('.course-card');
    const gap = parseInt(getComputedStyle(track).gap) || 0;
    const cardWidth = card.offsetWidth + gap;

    function updateButtons() {
        btnPrev.disabled = track.scrollLeft <= 0;
        btnNext.disabled =
            track.scrollLeft + track.offsetWidth >= track.scrollWidth - 1;
    }

    btnNext.addEventListener('click', () => {
        track.scrollLeft += cardWidth;
        setTimeout(updateButtons, 300);
    });

    btnPrev.addEventListener('click', () => {
        track.scrollLeft -= cardWidth;
        setTimeout(updateButtons, 300);
    });

    updateButtons();
}

document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".enroll-track");
    const prevBtn = document.querySelector(".enroll-prev");
    const nextBtn = document.querySelector(".enroll-next");

    const cardWidth = 320 + 24; // card + gap
    const visibleWidth = document.querySelector(".enroll-carousel").offsetWidth;
    const totalWidth = track.scrollWidth;

    let currentX = 0;
    const maxX = totalWidth - visibleWidth;

    nextBtn.addEventListener("click", () => {
        currentX += cardWidth;
        if (currentX > maxX) currentX = maxX;
        track.style.transform = `translateX(-${currentX}px)`;
    });

    prevBtn.addEventListener("click", () => {
        currentX -= cardWidth;
        if (currentX < 0) currentX = 0;
        track.style.transform = `translateX(-${currentX}px)`;
    });
});


  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  reveals.forEach(el => observer.observe(el));


// Isso inicializa TODOS os carrosséis que tenham a classe .slider-geral
const sliders = document.querySelectorAll('.slider-geral');

sliders.forEach((el) => {
    new Swiper(el, {
        slidesPerView: 1.2,
        spaceBetween: 20,
        loop: true,
        grabCursor: true,
        // Configuração correta de navegação
        navigation: {
            nextEl: el.querySelector('.swiper-button-next'),
            prevEl: el.querySelector('.swiper-button-prev'),
        },
        pagination: {
            el: el.querySelector('.swiper-pagination'),
            clickable: true,
        },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
});
