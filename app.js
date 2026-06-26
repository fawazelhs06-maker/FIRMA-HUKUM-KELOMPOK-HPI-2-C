document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. THEME TOGGLE (LIGHT / DARK MODE)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyElement = document.body;

    // Check LocalStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        bodyElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        bodyElement.setAttribute('data-theme', 'dark');
    } else {
        bodyElement.setAttribute('data-theme', 'light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = bodyElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        bodyElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });


    /* ==========================================================================
       2. STICKY HEADER & ACTIVE LINK INTERSECTION OBSERVER
       ========================================================================== */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for highlighting navigation links
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the sweet spot of viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));


    /* ==========================================================================
       3. MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const hamburger = document.getElementById('hamburger');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMobileMenu = () => {
        hamburger.classList.toggle('open');
        mobileOverlay.classList.toggle('open');
        bodyElement.style.overflow = mobileOverlay.classList.contains('open') ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileOverlay.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });


    /* ==========================================================================
       4. ANIMATED STAT COUNTERS
       ========================================================================== */
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            const updateNumber = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(easeProgress * target);

                stat.textContent = currentValue.toLocaleString('id-ID');

                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                } else {
                    stat.textContent = target.toLocaleString('id-ID');
                }
            };

            requestAnimationFrame(updateNumber);
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animateCounters();
                animated = true;
            }
        });
    }, { threshold: 0.1 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    /* ==========================================================================
       5. SERVICES DATA & MODALS
       ========================================================================== */
    const servicesData = {
        perdata: {
            title: "Hukum Perdata",
            desc: "Kami mendampingi Anda dalam penyelesaian berbagai konflik keperdataan secara profesional. Fokus kami adalah melindungi hak keperdataan Anda baik melalui jalur negosiasi (non-litigasi) maupun pertarungan hukum di pengadilan negeri (litigasi).",
            scope: [
                "Sengketa Kontrak & Wanprestasi (Ingkar Janji)",
                "Gugatan Perbuatan Melawan Hukum (PMH)",
                "Permasalahan Hutang Piutang & Penyitaan Aset",
                "Sengketa Kepemilikan Lahan & Properti",
                "Pengurusan dan Sengketa Hak Waris & Hibah",
                "Penyusunan dan Review Dokumen Perjanjian (Kontrak)"
            ],
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`
        },
        pidana: {
            title: "Hukum Pidana",
            desc: "Hak-hak hukum Anda di hadapan aparat penegak hukum sangat krusial. Tim kami siap mendampingi Anda di setiap tahap pemeriksaan pidana guna memastikan hak konstitusional Anda dihormati dan keadilan berjalan semestinya.",
            scope: [
                "Pendampingan Saksi / Terlapor di Kepolisian",
                "Pembelaan Tersangka pada Tahap Penyidikan",
                "Penyusunan Pledoi (Nota Pembelaan) di Persidangan",
                "Pendampingan Hukum Pidana Khusus (Korupsi, Narkotika, ITE)",
                "Upaya Hukum Banding, Kasasi, dan Peninjauan Kembali (PK)",
                "Pelaporan Pidana (Laporan Polisi) & Pengawalan Kasus"
            ],
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"></line><line x1="5" y1="7" x2="19" y2="7"></line><path d="M5 7a7 7 0 0 0 7 7 7 7 0 0 0 7-7"></path><path d="M2 17h6M16 17h6"></path><path d="M5 17c0 2 1.5 3 3 3s3-1 3-3-1.5-3-3-3-3 1-3 3Z"></path><path d="M13 17c0 2 1.5 3 3 3s3-1 3-3-1.5-3-3-3-3 1-3 3Z"></path></svg>`
        },
        bisnis: {
            title: "Hukum Bisnis",
            desc: "Dalam dunia korporasi, kepatuhan terhadap regulasi adalah kunci keberlanjutan bisnis. Kami menjadi mitra hukum eksternal yang merumuskan mitigasi risiko hukum komprehensif bagi perusahaan Anda.",
            scope: [
                "Pendirian Badan Usaha (PT, CV, PMA) & Legalitas Perizinan",
                "Drafting & Review Kontrak Bisnis Internasional & Domestik",
                "Kepatuhan Hukum Perusahaan (Corporate Compliance)",
                "Konsultasi Hukum Ketenagakerjaan & Hubungan Industrial",
                "Perlindungan Hak Kekayaan Intelektual (Merek, Paten, Hak Cipta)",
                "Penyelesaian Sengketa Niaga & Kepailitan (PKPU)"
            ],
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`
        },
        keluarga: {
            title: "Hukum Keluarga",
            desc: "Permasalahan domestik membutuhkan pendekatan hukum yang humanis sekaligus tegas. Kami mendampingi Anda melewati masa transisi keluarga dengan pendekatan kekeluargaan serta hukum yang menjaga hak-hak masa depan Anda.",
            scope: [
                "Gugatan Perceraian di Pengadilan Agama & Pengadilan Negeri",
                "Pembagian Harta Bersama (Harta Gono-Gini)",
                "Perebutan & Penetapan Hak Asuh Anak",
                "Penetapan Asal Usul Anak & Pengangkatan Anak (Adopsi)",
                "Sengketa Nafkah Anak & Mantan Istri",
                "Penyusunan Perjanjian Pranikah (Prenuptial Agreement)"
            ],
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline><path d="M12 15a1 1 0 0 0 1-1v-1a1 1 0 0 0-2 0v1a1 1 0 0 0 1 1z" fill="currentColor"></path></svg>`
        }
    };

    const modal = document.getElementById('service-modal');
    const modalClose = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title-slot');
    const modalDesc = document.getElementById('modal-desc-slot');
    const modalIcon = document.getElementById('modal-icon-slot');
    const modalList = document.getElementById('modal-list-slot');
    const serviceCards = document.querySelectorAll('.service-card');
    const modalCtaBtn = document.getElementById('modal-cta-btn');

    let previousActiveElement = null;

    const openModal = (serviceKey) => {
        const data = servicesData[serviceKey];
        if (!data) return;

        // Save active element for focus restoration
        previousActiveElement = document.activeElement;

        // Populate Modal Data
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        modalIcon.innerHTML = data.icon;
        
        modalList.innerHTML = '';
        data.scope.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            modalList.appendChild(li);
        });

        // Set CTA links or action
        modalCtaBtn.addEventListener('click', closeModal);

        // Open Modal
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        bodyElement.style.overflow = 'hidden';

        // Focus close button inside modal
        setTimeout(() => modalClose.focus(), 100);
    };

    const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        bodyElement.style.overflow = '';
        
        // Restore focus
        if (previousActiveElement) {
            previousActiveElement.focus();
        }
    };

    serviceCards.forEach(card => {
        const btn = card.querySelector('.btn-modal-open');
        const serviceKey = card.getAttribute('data-service');
        
        card.addEventListener('click', (e) => {
            // Avoid triggering double click on card if user directly clicked the button
            if (e.target.closest('.btn-modal-open') || !e.target.closest('a, button')) {
                openModal(serviceKey);
            }
        });
    });

    modalClose.addEventListener('click', closeModal);
    
    // Close modal on click outside content card
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });


    /* ==========================================================================
       6. TESTIMONIALS SLIDER
       ========================================================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prev-testi');
    const nextBtn = document.getElementById('next-testi');
    let currentSlide = 0;
    let autoSlideInterval = null;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    };

    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    };

    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 6000); // 6 seconds
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    if (slides.length > 0) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });

        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });

        startAutoSlide();
    }


    /* ==========================================================================
       7. FORM VALIDATION & SIMULATED ASYNC SUBMISSION
       ========================================================================== */
    const form = document.getElementById('consultation-form');
    const formSubmitBtn = document.getElementById('form-submit-btn');
    const formSuccessState = document.getElementById('form-success');
    const formResetBtn = document.getElementById('btn-form-reset');

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validateInput = (input) => {
        const inputGroup = input.closest('.input-group');
        let isValid = true;

        if (input.required) {
            if (!input.value.trim()) {
                isValid = false;
            }
        }

        if (isValid && input.type === 'email') {
            isValid = validateEmail(input.value.trim());
        }

        if (isValid) {
            inputGroup.classList.remove('error');
        } else {
            inputGroup.classList.add('error');
        }

        return isValid;
    };

    // Real-time validation on input change/blur
    const formInputs = form.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', () => validateInput(input));
        input.addEventListener('input', () => {
            const inputGroup = input.closest('.input-group');
            inputGroup.classList.remove('error');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isFormValid = true;
        formInputs.forEach(input => {
            const isValid = validateInput(input);
            if (!isValid) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Trigger loading state
            const spinner = formSubmitBtn.querySelector('.btn-spinner');
            const btnText = formSubmitBtn.querySelector('.btn-text');

            formSubmitBtn.disabled = true;
            spinner.classList.remove('hidden');
            btnText.textContent = "Mengirim Permohonan...";

            // Simulate Asynchronous API call
            setTimeout(() => {
                // Reset submit button state
                formSubmitBtn.disabled = false;
                spinner.classList.add('hidden');
                btnText.textContent = "Kirim Permohonan Konsultasi";

                // Show Success Screen
                form.classList.add('hidden');
                formSuccessState.classList.remove('hidden');
            }, 1800);
        }
    });

    formResetBtn.addEventListener('click', () => {
        form.reset();
        formSuccessState.classList.add('hidden');
        form.classList.remove('hidden');
    });


    /* ==========================================================================
       8. SCROLL TO TOP
       ========================================================================== */
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});
