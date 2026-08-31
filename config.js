/**
 * Guns.lol Style Portfolio Configuration
 * Easily modify your profile details, links, theme, media, 3D visualizers, Windows XP stories, and iPod playlist here!
 */
const CONFIG = {
    // Basic Profile Information
    profile: {
        username: "gongmya11",
        displayName: "gongmya11",
        avatarUrl: "./avt.jpg", // Path to avatar image
        bio: "✦ Full-Stack Developer & Tech Enthusiast ✦\nBuilding aesthetic web experiences.",
        status: {
            text: "Coding something cool...",
            indicatorColor: "#00ff88" // Online green indicator
        },
        // Profile Badges (Icons: FontAwesome class names)
        badges: [
            { name: "Verified", icon: "fa-solid fa-circle-check", color: "#00b0ff", title: "Verified Account" },
            { name: "Developer", icon: "fa-solid fa-code", color: "#ab47bc", title: "Full-Stack Developer" },
            { name: "XP Story", icon: "fa-solid fa-book-open", color: "#ff9800", title: "Read Windows XP Story", action: "openStoryModal" },
            { name: "My PC", icon: "fa-solid fa-desktop", color: "#4caf50", title: "View System Specs", action: "openPcModal" }
        ],
        // View counter (Simulated or initial count)
        views: 1337
    },

    // Windows XP Retro Story & PC Content
    xpStory: {
        title: "Chuyện thật của gongmya11 (Wordpad - Windows XP)",
        subtitle: "Nhật ký & Kỷ niệm công nghệ tuổi thơ",
        icon: "https://cdn.prod.website-files.com/68b2ace59d6cf033962cdda6/68cea168535cef7be0fa547e_Wordpad.avif",
        stories: [
            {
                heading: "💻 Máy tính đầu tiên & Windows XP",
                content: "Bắt đầu tiếp xúc với máy tính từ nhỏ với hệ điều hành Windows XP huyền thoại và màn hình lồi CRT. Mê mẩn âm thanh khởi động Windows XP và hình nền Bliss hòn đảo xanh."
            },
            {
                heading: "🎧 Đam mê âm nhạc & iPod Shuffle",
                content: "Luôn mang theo chiếc máy nghe nhạc MP3 nhỏ gọn, chăm chỉ chép nhạc mới mỗi tuần và nghe nhạc lofi / rap hàng giờ liền."
            },
            {
                heading: "⚡ Hành trình lập trình Full-Stack",
                content: "Tự tìm tòi viết những dòng code HTML, CSS, JavaScript đầu tiên và dần xây dựng nên những sản phẩm web 3D đầy tính nghệ thuật."
            }
        ]
    },

    xpPC: {
        title: "Máy tính của gongmya11 - System Properties",
        icon: "https://cdn.prod.website-files.com/68b2ace59d6cf033962cdda6/68cec2ced913fc58d6250959_My%20Computer.avif",
        os: "Guns.lol 3D OS (Windows XP Edition)",
        processor: "Neural AI Core @ 4.20GHz",
        memory: "64 GB High-Speed RAM",
        graphics: "Three.js WebGL 3D Shader Engine",
        status: "System Active & Operational 🟢"
    },

    // Three.js 3D WebGL Background Visualizer
    threejs: {
        enabled: true,
        // Mode options: 'cyberConstellation' | 'audioReactive' | 'wireframeShapes'
        mode: "cyberConstellation",
        particleCount: 160,
        shapeCount: 14,
        primaryColor: "#a855f7",    // Neon purple glow
        secondaryColor: "#06b6d4",  // Neon cyan glow
        accentColor: "#ec4899",     // Hot pink accent
        audioReactivity: true,       // 3D shapes pulse & bounce to music beats
        wireframeRotationSpeed: 0.008
    },

    // Background & Visual Media + iPod Playlist
    media: {
        // Video background file in workspace
        videoBackground: "./gameseg.mp4",
        // Fallback image if video fails to load
        fallbackImage: "./avt.jpg",
        // Multi-Track iPod Playlist
        playlist: [
            {
                title: "Lofi Chill Beats",
                artist: "Aesthetic Vibe",
                src: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3"
            },
            {
                title: "Synthwave Dreams",
                artist: "Retro Wave 80s",
                src: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a7071e.mp3?filename=synthwave-80s-110045.mp3"
            },
            {
                title: "Cyberpunk Phonk Beat",
                artist: "Night City Vibe",
                src: "https://cdn.pixabay.com/download/audio/2022/10/14/audio_9939f7e4e3.mp3?filename=cyberpunk-2099-122394.mp3"
            }
        ],
        // Click sound effect for buttons
        clickSound: "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3"
    },

    // Theme & Aesthetic Colors
    theme: {
        primaryColor: "#a855f7",    // Neon purple/violet main glow
        secondaryColor: "#ec4899",  // Hot pink accent
        backgroundColor: "#09090b", // Ultra dark theme background
        glassOpacity: 0.45,         // Glassmorphism card opacity
        enableCustomCursor: true     // Guns.lol style custom cursor trail
    },

    // Social Media Links & Actions
    socialLinks: [
        {
            name: "GitHub",
            icon: "fa-brands fa-github",
            url: "https://github.com/gongmya11",
            color: "#ffffff",
            description: "Check my repositories"
        },
        {
            name: "Discord",
            icon: "fa-brands fa-discord",
            value: "gongmya11", // Replace with your Discord username/tag
            copyOnClick: true,
            color: "#5865F2",
            description: "Click to copy Discord Tag"
        },
        {
            name: "Chuyện Tuổi Thơ",
            icon: "fa-solid fa-file-lines",
            action: "openStoryModal",
            color: "#ffaa00",
            description: "Mở nhật ký Windows XP"
        },
        {
            name: "Thông Số PC",
            icon: "fa-solid fa-desktop",
            action: "openPcModal",
            color: "#00e676",
            description: "Mở My Computer Specs"
        },
        {
            name: "Facebook",
            icon: "fa-brands fa-facebook",
            url: "https://facebook.com",
            color: "#1877F2",
            description: "Connect on Facebook"
        },
        {
            name: "Instagram",
            icon: "fa-brands fa-instagram",
            url: "https://instagram.com",
            color: "#E4405F",
            description: "Follow my photos"
        }
    ]
};
