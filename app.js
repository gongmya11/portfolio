/**
 * Guns.lol Style Portfolio Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check if CONFIG exists
    if (typeof CONFIG === 'undefined') {
        console.error('Configuration file config.js not loaded!');
        return;
    }

    // DOM Element References
    const enterOverlay = document.getElementById('enter-overlay');
    const enterTitle = document.getElementById('enter-title');
    const profileCard = document.getElementById('profile-card');
    
    const userAvatar = document.getElementById('user-avatar');
    const userDisplayName = document.getElementById('user-display-name');
    const userBio = document.getElementById('user-bio');
    const badgesWrapper = document.getElementById('badges-wrapper');
    const statusDot = document.getElementById('status-dot');
    
    const socialWrapper = document.getElementById('social-links-wrapper');
    const viewCount = document.getElementById('view-count');
    
    const bgVideo = document.getElementById('bg-video');
    const bgAudio = document.getElementById('bg-music');
    const clickSfx = document.getElementById('click-sfx');
    
    const songTitle = document.getElementById('song-title');
    const songArtist = document.getElementById('song-artist');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const playIcon = document.getElementById('play-icon');
    const equalizer = document.getElementById('equalizer');
    
    const audioToggleFixed = document.getElementById('audio-toggle-fixed');
    const fixedAudioIcon = document.getElementById('fixed-audio-icon');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    let isAudioPlaying = false;

    // Initialize Page with Configuration Data
    function initProfile() {
        // Page Title & Head Meta
        document.title = `${CONFIG.profile.displayName} | Guns.lol Portfolio`;
        
        // Avatar & Status
        userAvatar.src = CONFIG.profile.avatarUrl;
        userAvatar.onerror = () => { userAvatar.src = 'https://via.placeholder.com/150'; };
        if (CONFIG.profile.status && CONFIG.profile.status.indicatorColor) {
            statusDot.style.background = CONFIG.profile.status.indicatorColor;
            statusDot.style.boxShadow = `0 0 10px ${CONFIG.profile.status.indicatorColor}`;
        }
        
        // Display Name & Bio
        userDisplayName.textContent = CONFIG.profile.displayName;
        userBio.textContent = CONFIG.profile.bio;
        
        // Render Badges
        badgesWrapper.innerHTML = '';
        if (CONFIG.profile.badges && CONFIG.profile.badges.length > 0) {
            CONFIG.profile.badges.forEach(badge => {
                const badgeEl = document.createElement('div');
                badgeEl.className = 'badge-pill';
                badgeEl.title = badge.title || badge.name;
                badgeEl.innerHTML = `<i class="${badge.icon}" style="color: ${badge.color || '#fff'}"></i><span>${badge.name}</span>`;
                badgesWrapper.appendChild(badgeEl);
            });
        }
        
        // Render Social Links
        socialWrapper.innerHTML = '';
        if (CONFIG.socialLinks && CONFIG.socialLinks.length > 0) {
            CONFIG.socialLinks.forEach(link => {
                const btn = document.createElement('a');
                btn.className = 'social-btn';
                btn.style.setProperty('--btn-glow', link.color || 'rgba(168, 85, 247, 0.3)');
                
                const isCopy = link.copyOnClick;
                if (!isCopy && link.url) {
                    btn.href = link.url;
                    btn.target = '_blank';
                    btn.rel = 'noopener noreferrer';
                } else {
                    btn.href = 'javascript:void(0);';
                }

                btn.innerHTML = `
                    <div class="social-btn-left">
                        <div class="social-icon-wrapper" style="color: ${link.color || '#fff'}">
                            <i class="${link.icon}"></i>
                        </div>
                        <div>
                            <div class="social-name">${link.name}</div>
                            <div class="social-desc">${link.description || (isCopy ? 'Click to Copy' : 'Visit Link')}</div>
                        </div>
                    </div>
                    <div class="social-arrow">
                        <i class="${isCopy ? 'fa-regular fa-copy' : 'fa-solid fa-arrow-up-right-from-square'}"></i>
                    </div>
                `;

                btn.addEventListener('click', (e) => {
                    playClickSound();
                    if (isCopy) {
                        e.preventDefault();
                        copyToClipboard(link.value || link.name, `${link.name} copied to clipboard!`);
                    }
                });

                socialWrapper.appendChild(btn);
            });
        }

        // View Counter
        if (CONFIG.profile.views) {
            viewCount.textContent = Number(CONFIG.profile.views).toLocaleString();
        }

        // Setup Media & Audio Sources
        if (CONFIG.media) {
            if (CONFIG.media.videoBackground && bgVideo) {
                const source = bgVideo.querySelector('source');
                if (source) source.src = CONFIG.media.videoBackground;
                bgVideo.load();
            }
            if (CONFIG.media.bgMusic && bgAudio) {
                bgAudio.src = CONFIG.media.bgMusic;
            }
            if (CONFIG.media.clickSound && clickSfx) {
                clickSfx.src = CONFIG.media.clickSound;
            }
            if (CONFIG.media.songTitle) songTitle.textContent = CONFIG.media.songTitle;
            if (CONFIG.media.songArtist) songArtist.textContent = CONFIG.media.songArtist;
        }

        // Theme primary color customization
        if (CONFIG.theme && CONFIG.theme.primaryColor) {
            document.documentElement.style.setProperty('--primary', CONFIG.theme.primaryColor);
        }
    }

    // Play Click Sound Effect
    function playClickSound() {
        if (clickSfx && clickSfx.src) {
            clickSfx.currentTime = 0;
            clickSfx.volume = 0.4;
            clickSfx.play().catch(() => {});
        }
    }

    // Copy to Clipboard Toast
    function copyToClipboard(text, message) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(message || 'Copied to clipboard!');
        }).catch(() => {
            showToast('Failed to copy text.');
        });
    }

    function showToast(msg) {
        toastMessage.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    // Audio Control Functions
    function toggleAudio() {
        if (!bgAudio.src) return;

        if (isAudioPlaying) {
            bgAudio.pause();
            isAudioPlaying = false;
            playIcon.className = 'fa-solid fa-play';
            fixedAudioIcon.className = 'fa-solid fa-volume-xmark';
            equalizer.classList.remove('playing');
        } else {
            bgAudio.play().then(() => {
                isAudioPlaying = true;
                playIcon.className = 'fa-solid fa-pause';
                fixedAudioIcon.className = 'fa-solid fa-volume-high';
                equalizer.classList.add('playing');
            }).catch(err => {
                console.warn('Autoplay blocked:', err);
            });
        }
    }

    // Click to Enter Handler
    enterOverlay.addEventListener('click', () => {
        playClickSound();
        enterOverlay.classList.add('hidden');
        
        // Start Video playback
        if (bgVideo) {
            bgVideo.play().catch(() => {});
        }
        
        // Start Music playback
        toggleAudio();
    });

    playPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playClickSound();
        toggleAudio();
    });

    audioToggleFixed.addEventListener('click', (e) => {
        e.stopPropagation();
        playClickSound();
        toggleAudio();
    });

    // 3D Glass Card Tilt Effect on Mouse Move
    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth < 768) return; // Disable tilt on mobile
        
        const xAxis = (window.innerWidth / 2 - e.pageX) / 45;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 45;
        
        profileCard.style.transform = `rotateY(${xAxis}deg) rotateX(${-yAxis}deg)`;
    });

    // Reset tilt on mouse leave
    document.addEventListener('mouseleave', () => {
        profileCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });

    // Interactive Particle Background Canvas Effect
    function initParticles() {
        const canvas = document.getElementById('particle-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particles = [];
        const particleCount = 45;

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2 + 0.8,
                speedX: (Math.random() - 0.5) * 0.4,
                speedY: (Math.random() - 0.5) * 0.4,
                alpha: Math.random() * 0.6 + 0.2
            });
        }

        function drawParticles() {
            ctx.clearRect(0, 0, width, height);
            
            particles.forEach(p => {
                p.x += p.speedX;
                p.y += p.speedY;

                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(192, 132, 252, ${p.alpha})`;
                ctx.shadowBlur = 8;
                ctx.shadowColor = 'rgba(168, 85, 247, 0.8)';
                ctx.fill();
            });

            requestAnimationFrame(drawParticles);
        }

        drawParticles();
    }

    // Custom Mouse Trail Dot
    function initCustomCursor() {
        if (CONFIG.theme && CONFIG.theme.enableCustomCursor === false) return;

        const cursor = document.createElement('div');
        cursor.className = 'cursor-dot';
        document.body.appendChild(cursor);

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;

            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
    }

    // Run Initialization
    initProfile();
    initParticles();
    initCustomCursor();
});
