const profileData = {
    // --------------------------------------------------------
    // 1. ตั้งค่าธีมและพื้นหลัง
    // --------------------------------------------------------
    theme: {
        // ใส่ลิงก์รูปภาพ หรือ โค้ดสี (#000000) ที่ต้องการ
        background: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1080", 
        overlayOpacity: 0.75 // ความเข้มเงาดำ (0.1 - 0.9)
    },

    // --------------------------------------------------------
    // 2. ข้อมูลส่วนตัว
    // --------------------------------------------------------
    info: {
        name: "SUDLORZA",
        tagline: "Content Creator & Streamer",
        image: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
    },

    // 3. ข้อความพิมพ์ (Typing Effect)
    typingText: [
        "ยินดีต้อนรับสู่โปรไฟล์ของผม",
        "สร้างสรรค์คอนเทนต์คุณภาพ",
        "ติดต่องานได้ที่ลิงก์ด้านล่าง"
    ],

    // 4. ปุ่มหลัก (TikTok)
    mainButton: {
        text: "ติดตาม TikTok ของผม",
        url: "https://www.tiktok.com/@sudlorza?is_from_webapp=1&sender_device=pc",
        icon: "fa-tiktok",
        color: "#000000", 
        textColor: "#ffffff" 
    },

    // 5. สถิติ (Stats)
    stats: [
        { label: "Followers", value: "500K+" },
        { label: "Total Views", value: "25M+" }
    ],

    // 6. แนะนำคอนเทนต์ (Highlights)
    highlights: [
        {
            title: "VLOG LIFESTYLE",
            desc: "พาเที่ยว พากิน ถ่ายไปเรื่อยเก็บความทรงจำ",
            icon: "fa-camera-retro", color: "#FF6B6B"
        },
        {
            title: "TIKTOK SHOP",
            desc: "รีวิวสินค้าแบบจริงใจ คัดมาแล้วว่าดีจริง",
            icon: "fa-shopping-bag", color: "#4ECDC4"
        },
        
    ],

    // 7. ช่องทางติดตาม (Social Links)
    socials: [
        { name: "Instagram", url: "https://instagram.com", icon: "fa-instagram", color: "#E1306C" },
        { name: "Facebook", url: "https://facebook.com", icon: "fa-facebook-f", color: "#1877F2" },
        { name: "Line Contact", url: "https://line.me", icon: "fa-line", color: "#06C755" }
    ],

    // 8. Footer
    footer: "© 2024 SUDLOR OFFICIAL | All Rights Reserved."
};