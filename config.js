/**
 * Guns.lol Style Portfolio Configuration
 * Easily modify your profile details, links, theme, media, 3D visualizers, and iPod playlist here!
 */
const CONFIG = {
    // Basic Profile Information
    profile: {
        username: "gongmya11",
        displayName: "gongmya11",
        avatarUrl: "./avt.jpg", // Path to avatar image
        bio: "✦ Full-Stack Developer & Tech Enthusiast ✦\nCrafting aesthetic 3D web experiences.",
        status: {
            text: "Coding something cool...",
            indicatorColor: "#00ff88" // Online green indicator
        },
        // Profile Badges (Icons: FontAwesome class names)
        badges: [
            { name: "Verified", icon: "fa-solid fa-circle-check", color: "#00b0ff", title: "Verified Account" },
            { name: "Developer", icon: "fa-solid fa-code", color: "#ab47bc", title: "Full-Stack Developer" },
            { name: "VIP", icon: "fa-solid fa-crown", color: "#ffd700", title: "VIP Member" },
            { name: "Guns.lol", icon: "fa-solid fa-crosshair", color: "#ff2a6d", title: "Guns.lol Premium" }
        ],
        // View counter (Simulated or initial count)
        views: 1337
    },

    // Three.js 3D WebGL Background Visualizer
    threejs: {
        enabled: true,
        // Mode options: 'cyberConstellation' | 'audioReactive' | 'wireframeShapes'
        mode: "cyberConstellation",
        particleCount: 180,
        shapeCount: 14,
        primaryColor: "#a855f7",    // Neon purple glow
        secondaryColor: "#06b6d4",  // Neon cyan glow
        accentColor: "#ec4899",     // Hot pink accent
        audioReactivity: true,       // 3D shapes pulse & bounce to music beats
        wireframeRotationSpeed: 0.008
    },

    // Background & Visual Media + Multi-Track iPod Playlist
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
    // `copyOnClick: true` will copy `value` to clipboard (ideal for Discord tags)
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
        },
        {
            name: "Telegram",
            icon: "fa-brands fa-telegram",
            url: "https://t.me",
            color: "#24A1DE",
            description: "Message me on Telegram"
        },
        {
            name: "TikTok",
            icon: "fa-brands fa-tiktok",
            url: "https://tiktok.com",
            color: "#00f2fe",
            description: "Watch my TikToks"
        }
    ]
};
