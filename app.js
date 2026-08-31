/**
 * Guns.lol Style Portfolio Logic with Three.js 3D Engine, Windows XP Modals & iPod Multi-Track Player
 */

document.addEventListener('DOMContentLoaded', () => {
    if (typeof CONFIG === 'undefined') {
        console.error('Configuration file config.js not loaded!');
        return;
    }

    // DOM References
    const enterOverlay = document.getElementById('enter-overlay');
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
    const playlistIndexEl = document.getElementById('playlist-index');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const playIcon = document.getElementById('play-icon');
    const equalizer = document.getElementById('equalizer');
    
    const audioToggleFixed = document.getElementById('audio-toggle-fixed');
    const fixedAudioIcon = document.getElementById('fixed-audio-icon');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    // Windows XP Modals
    const xpStoryModal = document.getElementById('xp-story-modal');
    const xpStoryClose = document.getElementById('xp-story-close');
    const xpStoryContent = document.getElementById('xp-story-content');
    const xpStoryTitleText = document.getElementById('xp-story-title-text');

    const xpPcModal = document.getElementById('xp-pc-modal');
    const xpPcClose = document.getElementById('xp-pc-close');
    const xpPcOk = document.getElementById('xp-pc-ok');
    const xpPcDetails = document.getElementById('xp-pc-details');

    let isAudioPlaying = false;
    let currentTrackIndex = 0;
    let playlist = [];
    
    let audioContext = null;
    let analyser = null;
    let audioSource = null;
    let dataArray = null;

    // Initialize Profile & Playlist Details
    function initProfile() {
        document.title = `${CONFIG.profile.displayName} | Guns.lol 3D Portfolio`;
        
        userAvatar.src = CONFIG.profile.avatarUrl;
        userAvatar.onerror = () => { userAvatar.src = 'https://via.placeholder.com/150'; };
        if (CONFIG.profile.status && CONFIG.profile.status.indicatorColor) {
            statusDot.style.background = CONFIG.profile.status.indicatorColor;
            statusDot.style.boxShadow = `0 0 10px ${CONFIG.profile.status.indicatorColor}`;
        }
        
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
                
                badgeEl.addEventListener('click', () => {
                    playClickSound();
                    if (badge.action === 'openStoryModal') openStoryModal();
                    else if (badge.action === 'openPcModal') openPcModal();
                });

                badgesWrapper.appendChild(badgeEl);
            });
        }
        
        // Render Social Links
        socialWrapper.innerHTML = '';
        if (CONFIG.socialLinks && CONFIG.socialLinks.length > 0) {
            CONFIG.socialLinks.forEach(link => {
                const btn = document.createElement('a');
                btn.className = 'social-btn';
                btn.style.setProperty('--btn-glow', link.color || 'rgba(168, 85, 247, 0.35)');
                
                const isCopy = link.copyOnClick;
                const isAction = !!link.action;

                if (!isCopy && !isAction && link.url) {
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
                        <i class="${isCopy ? 'fa-regular fa-copy' : (isAction ? 'fa-solid fa-folder-open' : 'fa-solid fa-arrow-up-right-from-square')}"></i>
                    </div>
                `;

                btn.addEventListener('click', (e) => {
                    playClickSound();
                    if (isCopy) {
                        e.preventDefault();
                        copyToClipboard(link.value || link.name, `${link.name} copied to clipboard!`);
                    } else if (isAction) {
                        e.preventDefault();
                        if (link.action === 'openStoryModal') openStoryModal();
                        else if (link.action === 'openPcModal') openPcModal();
                    }
                });

                socialWrapper.appendChild(btn);
            });
        }

        if (CONFIG.profile.views) {
            viewCount.textContent = Number(CONFIG.profile.views).toLocaleString();
        }

        // Playlist Setup
        if (CONFIG.media && CONFIG.media.playlist && CONFIG.media.playlist.length > 0) {
            playlist = CONFIG.media.playlist;
        } else if (CONFIG.media && CONFIG.media.bgMusic) {
            playlist = [{
                title: CONFIG.media.songTitle || "Lofi Beats",
                artist: CONFIG.media.songArtist || "Aesthetic Vibe",
                src: CONFIG.media.bgMusic
            }];
        }

        loadTrack(0);

        if (CONFIG.media && CONFIG.media.videoBackground && bgVideo) {
            const source = bgVideo.querySelector('source');
            if (source) source.src = CONFIG.media.videoBackground;
            bgVideo.load();
        }

        if (CONFIG.media && CONFIG.media.clickSound && clickSfx) {
            clickSfx.src = CONFIG.media.clickSound;
        }

        if (CONFIG.theme && CONFIG.theme.primaryColor) {
            document.documentElement.style.setProperty('--primary', CONFIG.theme.primaryColor);
        }

        // Render Windows XP Modal Content
        initXpModals();
    }

    // Load Track by Playlist Index
    function loadTrack(index) {
        if (!playlist || playlist.length === 0) return;
        
        currentTrackIndex = (index + playlist.length) % playlist.length;
        const track = playlist[currentTrackIndex];
        
        songTitle.textContent = track.title || 'Lofi Beats';
        songArtist.textContent = track.artist || 'Aesthetic Vibe';
        if (playlistIndexEl) {
            playlistIndexEl.textContent = `Track ${currentTrackIndex + 1} / ${playlist.length}`;
        }
        
        bgAudio.src = track.src;
        if (isAudioPlaying) {
            bgAudio.play().catch(() => {});
        }
    }

    // Windows XP Modal Logic
    function initXpModals() {
        // Render Story Modal Content
        if (CONFIG.xpStory) {
            xpStoryTitleText.textContent = CONFIG.xpStory.title || "Wordpad - Windows XP";
            let html = '';
            if (CONFIG.xpStory.stories && CONFIG.xpStory.stories.length > 0) {
                CONFIG.xpStory.stories.forEach(story => {
                    html += `<h3>${story.heading}</h3><p>${story.content}</p>`;
                });
            }
            xpStoryContent.innerHTML = html;
        }

        // Render PC Modal Content
        if (CONFIG.xpPC) {
            xpPcDetails.innerHTML = `
                <p><strong>System:</strong> ${CONFIG.xpPC.os}</p>
                <p><strong>Processor:</strong> ${CONFIG.xpPC.processor}</p>
                <p><strong>Memory:</strong> ${CONFIG.xpPC.memory}</p>
                <p><strong>Graphics:</strong> ${CONFIG.xpPC.graphics}</p>
                <p><strong>Status:</strong> ${CONFIG.xpPC.status}</p>
            `;
        }

        // Event Listeners for Closing
        xpStoryClose.addEventListener('click', closeStoryModal);
        xpPcClose.addEventListener('click', closePcModal);
        xpPcOk.addEventListener('click', closePcModal);

        // Make Windows Draggable
        makeDraggable(xpStoryModal, document.getElementById('xp-story-header'));
        makeDraggable(xpPcModal, document.getElementById('xp-pc-header'));
    }

    function openStoryModal() {
        xpStoryModal.classList.add('active');
    }
    function closeStoryModal() {
        playClickSound();
        xpStoryModal.classList.remove('active');
    }

    function openPcModal() {
        xpPcModal.classList.add('active');
    }
    function closePcModal() {
        playClickSound();
        xpPcModal.classList.remove('active');
    }

    // Draggable Window Function
    function makeDraggable(modalEl, headerEl) {
        let posX = 0, posY = 0, mouseX = 0, mouseY = 0;
        
        if (!headerEl) return;
        headerEl.onmousedown = dragMouseDown;

        function dragMouseDown(e) {
            e.preventDefault();
            mouseX = e.clientX;
            mouseY = e.clientY;
            document.onmouseup = closeDragElement;
            document.onmousemove = elementDrag;
        }

        function elementDrag(e) {
            e.preventDefault();
            posX = mouseX - e.clientX;
            posY = mouseY - e.clientY;
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            modalEl.style.top = (modalEl.offsetTop - posY) + "px";
            modalEl.style.left = (modalEl.offsetLeft - posX) + "px";
            modalEl.style.transform = 'none'; // Clear translate calculation
        }

        function closeDragElement() {
            document.onmouseup = null;
            document.onmousemove = null;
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

    // Copy Toast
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

    // Setup Web Audio API Analyzer for 3D Audio Reactivity
    function initWebAudio() {
        if (audioContext) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioContext = new AudioContextClass();
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 64;
            dataArray = new Uint8Array(analyser.frequencyBinCount);

            if (bgAudio) {
                audioSource = audioContext.createMediaElementSource(bgAudio);
                audioSource.connect(analyser);
                analyser.connect(audioContext.destination);
            }
        } catch (e) {
            console.warn('Web Audio API initialized in fallback mode:', e);
        }
    }

    // Audio Playback Handler
    function toggleAudio() {
        if (!bgAudio.src) return;

        if (audioContext && audioContext.state === 'suspended') {
            audioContext.resume();
        }

        if (isAudioPlaying) {
            bgAudio.pause();
            isAudioPlaying = false;
            playIcon.className = 'fa-solid fa-play';
            fixedAudioIcon.className = 'fa-solid fa-volume-xmark';
            equalizer.classList.remove('playing');
        } else {
            initWebAudio();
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

    // Multi-Track Controls
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playClickSound();
        loadTrack(currentTrackIndex + 1);
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playClickSound();
        loadTrack(currentTrackIndex - 1);
    });

    bgAudio.addEventListener('ended', () => {
        loadTrack(currentTrackIndex + 1);
    });

    // Enter Overlay Click
    enterOverlay.addEventListener('click', () => {
        playClickSound();
        enterOverlay.classList.add('hidden');
        if (bgVideo) bgVideo.play().catch(() => {});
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

    // 3D Glass Card Tilt Effect
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - window.innerWidth / 2);
        mouseY = (e.clientY - window.innerHeight / 2);

        if (window.innerWidth >= 768) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 45;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 45;
            profileCard.style.transform = `rotateY(${xAxis}deg) rotateX(${-yAxis}deg)`;
        }
    });

    document.addEventListener('mouseleave', () => {
        profileCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });

    // Three.js 3D WebGL Scene Engine
    function initThreeJS() {
        if (typeof THREE === 'undefined' || !CONFIG.threejs || !CONFIG.threejs.enabled) return;

        const canvas = document.getElementById('three-canvas');
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 30;

        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create 3D Particle Starfield
        const particleCount = CONFIG.threejs.particleCount || 150;
        const particleGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 80;
            positions[i + 1] = (Math.random() - 0.5) * 80;
            positions[i + 2] = (Math.random() - 0.5) * 80;
        }

        particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const particleMaterial = new THREE.PointsMaterial({
            color: new THREE.Color(CONFIG.threejs.primaryColor || '#a855f7'),
            size: 0.8,
            transparent: true,
            opacity: 0.75,
            blending: THREE.AdditiveBlending
        });

        const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particleSystem);

        // Floating 3D Polyhedrons
        const shapesGroup = new THREE.Group();
        const shapeCount = CONFIG.threejs.shapeCount || 12;
        const geometries = [
            new THREE.IcosahedronGeometry(1.5, 0),
            new THREE.OctahedronGeometry(1.4, 0),
            new THREE.TorusGeometry(1.2, 0.4, 16, 32),
            new THREE.TorusKnotGeometry(1.0, 0.3, 64, 8)
        ];

        const materials = [
            new THREE.MeshBasicMaterial({
                color: new THREE.Color(CONFIG.threejs.primaryColor || '#a855f7'),
                wireframe: true,
                transparent: true,
                opacity: 0.4
            }),
            new THREE.MeshBasicMaterial({
                color: new THREE.Color(CONFIG.threejs.secondaryColor || '#06b6d4'),
                wireframe: true,
                transparent: true,
                opacity: 0.45
            }),
            new THREE.MeshBasicMaterial({
                color: new THREE.Color(CONFIG.threejs.accentColor || '#ec4899'),
                wireframe: true,
                transparent: true,
                opacity: 0.35
            })
        ];

        const shapeObjects = [];

        for (let i = 0; i < shapeCount; i++) {
            const geom = geometries[i % geometries.length];
            const mat = materials[i % materials.length];
            const mesh = new THREE.Mesh(geom, mat);

            mesh.position.x = (Math.random() - 0.5) * 60;
            mesh.position.y = (Math.random() - 0.5) * 60;
            mesh.position.z = (Math.random() - 0.5) * 40 - 10;

            const scale = Math.random() * 0.8 + 0.6;
            mesh.scale.set(scale, scale, scale);

            mesh.userData = {
                baseScale: scale,
                rotSpeedX: (Math.random() - 0.5) * 0.02,
                rotSpeedY: (Math.random() - 0.5) * 0.02,
                floatSpeed: Math.random() * 0.01 + 0.005,
                floatOffset: Math.random() * Math.PI * 2
            };

            shapeObjects.push(mesh);
            shapesGroup.add(mesh);
        }

        scene.add(shapesGroup);

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        let clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);
            const elapsedTime = clock.getElapsedTime();

            let audioBass = 0;
            if (isAudioPlaying && analyser && dataArray) {
                analyser.getByteFrequencyData(dataArray);
                let sum = 0;
                for (let i = 0; i < 8; i++) {
                    sum += dataArray[i];
                }
                audioBass = (sum / 8) / 255;
            }

            particleSystem.rotation.y = elapsedTime * 0.05;
            particleSystem.rotation.x = elapsedTime * 0.03;
            if (audioBass > 0) {
                particleMaterial.size = 0.8 + audioBass * 0.6;
            }

            shapeObjects.forEach(mesh => {
                mesh.rotation.x += mesh.userData.rotSpeedX;
                mesh.rotation.y += mesh.userData.rotSpeedY;
                mesh.position.y += Math.sin(elapsedTime * 2 + mesh.userData.floatOffset) * 0.02;

                const pulseScale = mesh.userData.baseScale * (1 + audioBass * 0.45);
                mesh.scale.set(pulseScale, pulseScale, pulseScale);
            });

            camera.position.x += (mouseX * 0.01 - camera.position.x) * 0.05;
            camera.position.y += (-mouseY * 0.01 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
        }

        animate();
    }

    // Custom Cursor Trail
    function initCustomCursor() {
        if (CONFIG.theme && CONFIG.theme.enableCustomCursor === false) return;

        const cursor = document.createElement('div');
        cursor.className = 'cursor-dot';
        document.body.appendChild(cursor);

        let curX = 0, curY = 0;
        let targetX = 0, targetY = 0;

        document.addEventListener('mousemove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
        });

        function animateCursor() {
            curX += (targetX - curX) * 0.2;
            curY += (targetY - curY) * 0.2;
            cursor.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
    }

    // Initialization Call
    initProfile();
    initThreeJS();
    initCustomCursor();
});
