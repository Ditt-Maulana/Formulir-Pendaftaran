document.addEventListener('DOMContentLoaded', function() {
    // Init AOS
    if (window.AOS) {
        AOS.init({ duration: 800, easing: 'ease-in-out', once: true, mirror: false });
    }

    // GSAP + ScrollTrigger parallax dan reveal
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        // Parallax hero background (overlay)
        gsap.to('.hero::before', {
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            },
            // tidak bisa seleksi pseudo langsung; gunakan filter ke hero container
        });
        // Parallax shapes
        gsap.utils.toArray('.hero-shapes span').forEach((el, i) => {
            gsap.to(el, {
                y: (i % 2 === 0 ? -1 : 1) * 40,
                x: (i % 3 === 0 ? -1 : 1) * 20,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });
        });
        // Register section slight rise
        gsap.from('#register .container', {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '#register', start: 'top 80%' }
        });
    }

    // Intersection Observer untuk reveal on scroll (fallback AOS)
    const revealEls = document.querySelectorAll('.animate-reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
            });
        }, { threshold: 0.2 });
        revealEls.forEach(el => io.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('visible'));
    }

    // Registration Form: validate & render ID card
    const registrationForm = document.getElementById('registration-form');
    const idCardContainer = document.getElementById('id-card-container');

    if (registrationForm && idCardContainer) {
        registrationForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const submitBtn = registrationForm.querySelector('button[type="submit"]');
            if (submitBtn) { submitBtn.disabled = true; submitBtn.style.opacity = '0.8'; }

            const nameInput = document.getElementById('regName');
            const nimInput = document.getElementById('regNim');
            const jurusanInput = document.getElementById('regJurusan');
            const angkatanInput = document.getElementById('regAngkatan');
            const photoInput = document.getElementById('regPhoto');
            const photoFileInput = document.getElementById('regPhotoFile');

            [nameInput, nimInput].forEach(el => el && el.classList.remove('input-error'));

            const name = nameInput ? nameInput.value.trim() : '';
            const nim = nimInput ? nimInput.value.trim() : '';
            const jurusan = jurusanInput ? jurusanInput.value.trim() : '';
            const angkatan = angkatanInput ? angkatanInput.value.trim() : '';
            const photoUrl = photoInput ? photoInput.value.trim() : '';
            const photoFile = photoFileInput && photoFileInput.files && photoFileInput.files[0] ? photoFileInput.files[0] : null;

            let isValid = true;
            if (!name) { isValid = false; nameInput.classList.add('input-error'); }
            if (!nim || !/^\d+$/.test(nim)) { isValid = false; nimInput.classList.add('input-error'); }
            if (!isValid) { alert('Mohon isi Nama dan NIM yang valid (NIM hanya angka).'); if (submitBtn) { submitBtn.disabled = false; submitBtn.style.opacity = '1'; } return; }

            const safeText = (t) => t.replace(/[&<>"]/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
            const renderCard = (photoSrc) => {
                idCardContainer.innerHTML = `
                    <div class=\"card-tilt\">
                        <div class=\"lanyard\"><div class=\"clip\"></div></div>
                        <div class=\"id-card\" id=\"idCard3D\">
                            <div class=\"id-card__shine\"></div>
                            <div class=\"id-card__glare\"></div>
                            <div class=\"id-card__header\">
                                <div class=\"id-card__brand\">
                                    <img src=\"https://hmtiudinus.org/img/logo_hmti.png\" alt=\"Logo\" />
                                    <div>
                                        <div class=\"id-card__title\">Kartu Anggota</div>
                                        <div class=\"text-xs opacity-80\">HMTI</div>
                                    </div>
                                </div>
                                <div class=\"id-card__chip\"></div>
                            </div>
                            <div class=\"id-card__body\">
                                <img class=\"id-card__photo\" src=\"${safeText(photoSrc)}\" alt=\"Foto\"/>
                                <div class=\"id-card__info\">
                                    <div>
                                        <div class=\"id-card__label\">Nama</div>
                                        <div class=\"id-card__value\">${safeText(name)}</div>
                                    </div>
                                    <div>
                                        <div class=\"id-card__label\">NIM</div>
                                        <div class=\"id-card__value\">${safeText(nim)}</div>
                                    </div>
                                    ${jurusan ? `<div><div class=\\\"id-card__label\\\">Jurusan</div><div class=\\\"id-card__value\\\">${safeText(jurusan)}</div></div>` : ''}
                                    ${angkatan ? `<div><div class=\\\"id-card__label\\\">Angkatan</div><div class=\\\"id-card__value\\\">${safeText(angkatan)}</div></div>` : ''}
                                </div>
                            </div>
                            <div class=\"id-card__footer\">Valid ${new Date().getFullYear()}</div>
                        </div>
                    </div>
                `;

                initCardInteractions();
            };

            if (photoFile) {
                const reader = new FileReader();
                reader.onload = (e) => { renderCard(e.target.result); if (submitBtn) { submitBtn.disabled = false; submitBtn.style.opacity = '1'; } };
                reader.readAsDataURL(photoFile);
            } else {
                const displayPhoto = photoUrl || 'https://source.unsplash.com/random/200x260/?portrait,student';
                renderCard(displayPhoto);
                if (submitBtn) { submitBtn.disabled = false; submitBtn.style.opacity = '1'; }
            }
        });
    }

    // Fireflies dynamic creation + mouse interaction
    const firefliesContainer = document.querySelector('.fireflies');
    if (firefliesContainer) {
        const COUNT = 28;
        for (let i = 0; i < COUNT; i++) {
            const f = document.createElement('div');
            f.className = 'firefly';
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const dx = (Math.random() * 80 - 40) + 'px';
            const dy = (Math.random() * 80 - 40) + 'px';
            const t = (Math.random() * 8 + 8) + 's';
            f.style.left = left + '%';
            f.style.top = top + '%';
            f.style.setProperty('--dx', dx);
            f.style.setProperty('--dy', dy);
            f.style.setProperty('--t', t);
            firefliesContainer.appendChild(f);
        }

        const hero = document.getElementById('hero');
        let interactTimeout;
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;
            const flies = Array.from(firefliesContainer.children);
            flies.forEach(f => f.classList.remove('interact'));
            flies.sort((a,b) => {
                const ax = parseFloat(a.style.left) / 100 * rect.width;
                const ay = parseFloat(a.style.top) / 100 * rect.height;
                const bx = parseFloat(b.style.left) / 100 * rect.width;
                const by = parseFloat(b.style.top) / 100 * rect.height;
                const da = (ax-mx)*(ax-mx) + (ay-my)*(ay-my);
                const db = (bx-mx)*(bx-mx) + (by-my)*(by-my);
                return da - db;
            });
            const NEAR = 6;
            for (let i = 0; i < Math.min(NEAR, flies.length); i++) {
                const f = flies[i];
                const fx = parseFloat(f.style.left) / 100 * rect.width;
                const fy = parseFloat(f.style.top) / 100 * rect.height;
                const vx = (mx - fx) * 0.08;
                const vy = (my - fy) * 0.08;
                f.style.setProperty('--mx', vx + 'px');
                f.style.setProperty('--my', vy + 'px');
                f.classList.add('interact');
            }
            clearTimeout(interactTimeout);
            interactTimeout = setTimeout(() => { flies.forEach(f => f.classList.remove('interact')); }, 200);
        });
    }

    function initCardInteractions() {
        const tiltWrapper = document.querySelector('.card-tilt');
        const card = document.getElementById('idCard3D');
        if (!tiltWrapper || !card) return;

        // Inisialisasi VanillaTilt untuk stabilitas efek tilt
        if (window.VanillaTilt) {
            VanillaTilt.init(card, { max: 16, speed: 400, glare: true, 'max-glare': 0.25 });
        }

        // Shine mengikuti pointer
        tiltWrapper.addEventListener('mousemove', (e) => {
            const rect = tiltWrapper.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            card.style.setProperty('--sx', Math.round(px * 100) + '%');
            card.style.setProperty('--sy', Math.round(py * 100) + '%');
            tiltWrapper.classList.add('active');
        });
        tiltWrapper.addEventListener('mouseleave', () => { tiltWrapper.classList.remove('active'); });

        // Drag ringan
        let isDragging = false; let startX = 0, startY = 0; let currentX = 0, currentY = 0;
        tiltWrapper.addEventListener('mousedown', (e) => { isDragging = true; startX = e.clientX - currentX; startY = e.clientY - currentY; tiltWrapper.style.cursor = 'grabbing'; });
        window.addEventListener('mousemove', (e) => { if (!isDragging) return; currentX = e.clientX - startX; currentY = e.clientY - startY; tiltWrapper.style.transform = `translate(${currentX}px, ${currentY}px)`; });
        window.addEventListener('mouseup', () => { if (!isDragging) return; isDragging = false; tiltWrapper.style.cursor = 'default'; });
    }
});
