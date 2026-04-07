document.addEventListener('DOMContentLoaded', () => {

    // =========================================================
    // 1. SMOOTH SCROLLING FOR ALL ANCHOR LINKS
    // =========================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = document.getElementById('header')?.offsetHeight || 80;
                const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
                window.scrollTo({ top, behavior: 'smooth' });
                // Close mobile nav if open
                document.getElementById('nav')?.classList.remove('active');
            }
        });
    });

    // =========================================================
    // 2. STICKY HEADER (show on scroll down, hide at top)
    // =========================================================
    const header = document.getElementById('header');
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY > 100) {
            header.classList.add('sticky', 'show');
        } else {
            header.classList.remove('sticky', 'show');
        }
        lastScroll = scrollY;
    });

    // =========================================================
    // 3. MOBILE HAMBURGER MENU
    // =========================================================
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            nav.classList.toggle('active');
            // Animate hamburger to X
            const lines = hamburger.querySelectorAll('line');
            hamburger.classList.toggle('open');
        });
        // Close nav when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
                nav.classList.remove('active');
            }
        });
    }

    // =========================================================
    // 3b. PRODUCTS DROPDOWN — Click to open/close
    // =========================================================
    const productsToggle = document.getElementById('productsToggle');
    const productsDropdownWrapper = document.getElementById('productsDropdown');

    if (productsToggle && productsDropdownWrapper) {
        productsToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            productsDropdownWrapper.classList.toggle('open');
        });

        // Close when clicking a dropdown item
        document.querySelectorAll('.nav-dropdown-item').forEach(item => {
            item.addEventListener('click', () => {
                productsDropdownWrapper.classList.remove('open');
            });
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!productsDropdownWrapper.contains(e.target)) {
                productsDropdownWrapper.classList.remove('open');
            }
        });
    }

    // =========================================================
    // 4. PRODUCT CAROUSEL WITH ZOOM
    // =========================================================
    const mainImg = document.getElementById('mainImage');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const thumbs = document.querySelectorAll('.thumb');

    if (mainImg && thumbs.length > 0) {
        const images = Array.from(thumbs).map(thumb => thumb.querySelector('img').src);
        let currentIndex = 0;

        function updateCarousel(index) {
            // Fade transition
            mainImg.style.opacity = '0';
            setTimeout(() => {
                mainImg.src = images[index];
                mainImg.style.opacity = '1';
            }, 200);
            thumbs.forEach(t => t.classList.remove('active'));
            thumbs[index].classList.add('active');
            currentIndex = index;
        }

        // Set initial CSS transition
        mainImg.style.transition = 'opacity 0.2s ease';

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                updateCarousel((currentIndex + 1) % images.length);
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                updateCarousel((currentIndex - 1 + images.length) % images.length);
            });
        }
        thumbs.forEach((thumb, i) => {
            thumb.addEventListener('click', () => updateCarousel(i));
        });

        // Zoom on hover
        const mainImgContainer = document.getElementById('carouselMain');
        if (mainImgContainer) {
            mainImgContainer.addEventListener('mousemove', (e) => {
                const { left, top, width, height } = mainImgContainer.getBoundingClientRect();
                const xPercent = ((e.clientX - left) / width) * 100;
                const yPercent = ((e.clientY - top) / height) * 100;
                mainImg.style.transformOrigin = `${xPercent}% ${yPercent}%`;
                mainImg.style.transform = 'scale(1.8)';
            });
            mainImgContainer.addEventListener('mouseleave', () => {
                mainImg.style.transform = 'scale(1)';
                mainImg.style.transformOrigin = 'center center';
            });
        }
    }

    // =========================================================
    // 5. MANUFACTURING PROCESS STEPS (Tabs)
    // =========================================================
    const mfgStepBtns = document.querySelectorAll('.mfg-step-btn');
    const mfgTitle = document.getElementById('mfgStepTitle');
    const mfgDesc = document.getElementById('mfgStepDesc');
    const mfgFeaturesList = document.getElementById('mfgStepFeatures');
    const mfgStepImage = document.getElementById('mfgStepImage');
    const mfgPrev = document.getElementById('mfgPrev');
    const mfgNext = document.getElementById('mfgNext');

    const mfgSteps = [
        {
            title: 'High-Grade Raw Material Selection',
            desc: 'Only PE100 grade HDPE granules are sourced from certified suppliers. Each batch is tested for melt flow index, density, and contaminant levels before entering production.',
            features: ['PE100 grade material', 'Optimal molecular weight distribution', 'Certified supplier audits'],
        },
        {
            title: 'Precision Extrusion Process',
            desc: 'HDPE granules are melted and extruded through precision-engineered dies to form a continuous pipe profile with controlled wall thickness and bore diameter.',
            features: ['Temperature-controlled barrel zones', 'Precision die tooling', 'Continuous melt pressure monitoring'],
        },
        {
            title: 'Controlled Cooling & Calibration',
            desc: 'Vacuum sizing tanks ensure the precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity throughout the pipe length.',
            features: ['Vacuum calibration tanks', 'Water cooling baths', 'Dimensional accuracy control'],
        },
        {
            title: 'Precision Sizing & Measurement',
            desc: 'Laser-guided measurement systems continuously monitor pipe diameter, ovality, and wall thickness to ensure compliance with IS:4984 and ISO:4427 standards.',
            features: ['Laser OD measurement', 'Real-time wall thickness gauging', 'Automated deviation alerts'],
        },
        {
            title: 'Stringent Quality Control',
            desc: 'Each pipe undergoes hydrostatic pressure tests, impact tests, and bend tests per BIS standards. Our in-house NABL accredited lab ensures zero compromise on quality.',
            features: ['Hydrostatic burst test', 'Impact resistance test', 'NABL accredited testing lab'],
        },
        {
            title: 'Permanent Pipe Marking',
            desc: 'Inkjet printing systems apply permanent, tamper-proof markings with product code, size, pressure rating, manufacturer details, and production batch for full traceability.',
            features: ['IS standard compliant markings', 'Batch traceability codes', 'UV-resistant ink systems'],
        },
        {
            title: 'Precision Cutting to Length',
            desc: 'Flying saws cut pipes to exact customer-specified lengths with smooth, perpendicular ends. Coil winders automatically spool smaller diameter pipes for easy transport.',
            features: ['Automatic flying cutters', 'Custom length cutting', 'Burr-free smooth ends'],
        },
        {
            title: 'Secure Packaging & Dispatch',
            desc: 'Finished pipes are bundled, wrapped, and labelled with full product details. We ensure safe transit with reinforced end caps and protective wrapping for all sizes.',
            features: ['Protective end caps', 'Reinforced bundling straps', 'Full dispatch documentation'],
        },
    ];

    let currentStep = 0;

    function updateMfgStep(index) {
        if (!mfgTitle || !mfgDesc || !mfgFeaturesList) return;
        const step = mfgSteps[index];
        const card = document.getElementById('mfgDisplayCard');
        if (card) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
        }
        setTimeout(() => {
            mfgTitle.textContent = step.title;
            mfgDesc.textContent = step.desc;
            mfgFeaturesList.innerHTML = step.features.map(f => `
                <li>
                    <span class="check-circle">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </span>
                    <span>${f}</span>
                </li>`).join('');
            if (card) {
                card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        }, 200);

        mfgStepBtns.forEach(b => b.classList.remove('active'));
        if (mfgStepBtns[index]) mfgStepBtns[index].classList.add('active');
        currentStep = index;
    }

    mfgStepBtns.forEach((btn, i) => {
        btn.addEventListener('click', () => updateMfgStep(i));
    });

    if (mfgNext) {
        mfgNext.addEventListener('click', () => {
            updateMfgStep((currentStep + 1) % mfgSteps.length);
        });
    }
    if (mfgPrev) {
        mfgPrev.addEventListener('click', () => {
            updateMfgStep((currentStep - 1 + mfgSteps.length) % mfgSteps.length);
        });
    }

    // =========================================================
    // 6. FAQ ACCORDION
    // =========================================================
    const faqCards = document.querySelectorAll('.faq-card');
    faqCards.forEach(card => {
        const faqHeader = card.querySelector('.faq-header');
        if (!faqHeader) return;
        faqHeader.style.cursor = 'pointer';
        faqHeader.addEventListener('click', () => {
            const isActive = card.classList.contains('active');
            faqCards.forEach(c => c.classList.remove('active'));
            if (!isActive) card.classList.add('active');
        });
    });

    // =========================================================
    // 7. APPLICATIONS CAROUSEL (Horizontal scroll)
    // =========================================================
    const appTrack = document.getElementById('appTrack');
    const appPrev = document.getElementById('appPrev');
    const appNext = document.getElementById('appNext');

    if (appTrack && appPrev && appNext) {
        let appIndex = 0;
        const slides = document.querySelectorAll('.app-slide');
        const totalSlides = slides.length;
        const visibleSlides = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;

        appTrack.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)';

        function scrollApp(dir) {
            const slideWidth = slides[0].offsetWidth + 24;
            const maxIndex = Math.max(0, totalSlides - visibleSlides);
            appIndex = Math.min(Math.max(appIndex + dir, 0), maxIndex);
            appTrack.style.transform = `translateX(-${appIndex * slideWidth}px)`;
            appPrev.disabled = appIndex === 0;
            appNext.disabled = appIndex >= maxIndex;
            appPrev.style.opacity = appIndex === 0 ? '0.4' : '1';
            appNext.style.opacity = appIndex >= maxIndex ? '0.4' : '1';
        }

        appNext.addEventListener('click', () => scrollApp(1));
        appPrev.addEventListener('click', () => scrollApp(-1));
        scrollApp(0); // Initialize button states
    }

    // =========================================================
    // 8. CONTACT & QUOTE FORM VALIDATION + SUCCESS FEEDBACK
    // =========================================================
    function setupForm(formEl) {
        if (!formEl) return;
        const btn = formEl.querySelector('button[type="submit"]');
        formEl.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = formEl.querySelectorAll('input[required], select[required], textarea[required]');
            let valid = true;

            inputs.forEach(input => {
                input.style.borderColor = '';
                if (!input.value.trim()) {
                    input.style.borderColor = '#EF4444';
                    input.style.outline = 'none';
                    valid = false;
                }
            });

            if (!valid) {
                // Shake animation on form
                formEl.style.animation = 'shake 0.4s ease';
                setTimeout(() => formEl.style.animation = '', 400);
                return;
            }

            if (btn) {
                const original = btn.textContent;
                btn.textContent = '✓ Request Submitted!';
                btn.style.backgroundColor = '#16a34a';
                btn.disabled = true;
                setTimeout(() => {
                    btn.textContent = original;
                    btn.style.backgroundColor = '';
                    btn.disabled = false;
                    formEl.reset();
                }, 3000);
            }
        });
    }

    setupForm(document.querySelector('.contact-form'));
    setupForm(document.querySelector('.final-form-card form'));

    // =========================================================
    // 9. LEARN MORE / EXPERT BUTTONS — Smooth scroll to #quote
    // =========================================================
    document.querySelectorAll('.btn-learn-more, .btn-expert').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById('quote');
            if (target) {
                const top = target.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // =========================================================
    // 10. DOWNLOAD PDF BUTTONS — Friendly feedback
    // =========================================================
    document.querySelectorAll('.btn-download-pdf').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const original = btn.innerHTML;
            btn.innerHTML = '✓ Downloading...';
            btn.style.color = '#16a34a';
            setTimeout(() => {
                btn.innerHTML = original;
                btn.style.color = '';
            }, 2000);
        });
    });

    // =========================================================
    // 11. SCROLL-REVEAL ANIMATION (fade-in on scroll)
    // =========================================================
    const animatableElements = document.querySelectorAll(
        '.f-card, .testimonial-card, .portfolio-card, .resource-item, .spec-row, .app-slide'
    );

    // Add base styles
    animatableElements.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = `opacity 0.5s ease ${(i % 4) * 0.1}s, transform 0.5s ease ${(i % 4) * 0.1}s`;
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    animatableElements.forEach(el => revealObserver.observe(el));

    // =========================================================
    // 12. INJECT SHAKE ANIMATION KEYFRAMES
    // =========================================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-6px); }
            40% { transform: translateX(6px); }
            60% { transform: translateX(-4px); }
            80% { transform: translateX(4px); }
        }
    `;
    document.head.appendChild(style);

});
