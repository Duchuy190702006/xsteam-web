const firebaseConfig = {
    // 🔴 DÁN CẤU HÌNH FIREBASE CỦA BẠN VÀO ĐÂY:
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// --- Logic Giỏ Hàng Mức Toàn Cục ---
let cart = JSON.parse(localStorage.getItem('xsteam_cart')) || [];

window.showToast = function(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
    toast.innerHTML = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hiding');
        toast.addEventListener('transitionend', () => toast.remove());
    }, 3000);
};

window.addToCart = function(id, title) {
    if (!cart.some(item => item.id === id)) {
        cart.push({ id, title });
        localStorage.setItem('xsteam_cart', JSON.stringify(cart));
        updateCartCount();
        showToast(`Đã thêm <strong>${title}</strong> vào giỏ hàng!`, 'success');
    } else {
        showToast(`<strong>${title}</strong> đã có trong giỏ hàng!`, 'error');
    }
};
function updateCartCount() {
    const countEl = document.getElementById('cartCount');
    if (countEl) {
        countEl.textContent = cart.length;
        countEl.style.display = cart.length > 0 ? 'inline-block' : 'none';
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    updateCartCount();
    const gameGrid = document.getElementById('gameGrid');

    // Dữ liệu mô phỏng danh sách game
    const games = [
        { id: "4", title: "Cyberpunk 2077", discount: "-50%", originalPrice: "990.000đ", finalPrice: "495.000đ", image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/e9047d8ec47ae3d94bb8b464fb0fc9e9972b4ac7/header.jpg?t=1769690377" },
        { id: "5", title: "Elden Ring", discount: "-30%", originalPrice: "799.000đ", finalPrice: "559.000đ", image: "https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/YMUoJUYNX0xWk6eTKuZLr5Iw.jpg", imgPosition: "center 20%" },
        { id: "6", title: "Baldur's Gate 3", discount: "-10%", originalPrice: "990.000đ", finalPrice: "891.000đ", image: "https://images.wallpapersden.com/image/download/baldur-s-gate-3-gaming-poster_bmVuZmyUmZqaraWkpJRobWllrWdma2U.jpg" },
        { id: "7", title: "Hogwarts Legacy", discount: "-40%", originalPrice: "1.050.000đ", finalPrice: "630.000đ", image: "https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch/70010000014724/72ce0a17215521a167c3da579db4cc48a2f7a52eacc81ad985ba20fd6817fdc2" },
        { id: "8", title: "Grand Theft Auto V", discount: "-63%", originalPrice: "350.000đ", finalPrice: "129.500đ", image: "https://cellphones.com.vn/sforum/wp-content/uploads/2021/07/gta-5-5.png" },
        { id: "9", title: "Red Dead Redemption 2", discount: "-67%", originalPrice: "1.000.000đ", finalPrice: "330.000đ", image: "https://kamikey.com/wp-content/uploads/2025/01/red-dead-redemtion-2.jpg" },
        { id: "10", title: "Sekiro: Shadows Die Twice", discount: "-50%", originalPrice: "1.290.000đ", finalPrice: "645.000đ", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/capsule_616x353.jpg?t=1762888662", imgPosition: "center top" },
        { id: "14", title: "The Witcher 3: Wild Hunt", discount: "-75%", originalPrice: "800.000đ", finalPrice: "200.000đ", image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/ad9240e088f953a84aee814034c50a6a92bf4516/header.jpg?t=1768303991" },
        { id: "13", title: "Ghost of Tsushima", discount: "-50%", originalPrice: "1.490.000đ", finalPrice: "745.000đ", image: "https://image.api.playstation.com/vulcan/ap/rnd/202010/0222/b3iB2zf2xHj9shC0XDTULxND.png" }
    ];

    // Tạo giao diện cho từng game và thêm vào lưới
    if (gameGrid) {
        games.forEach(game => {
        let priceHTML = '';
        if (game.discount) {
            priceHTML = `
                <div class="discount-block">
                    <div class="discount-pct">${game.discount}</div>
                    <div class="prices">
                        <div class="original-price">${game.originalPrice}</div>
                        <div class="final-price">${game.finalPrice}</div>
                    </div>
                </div>
            `;
        } else {
            priceHTML = `<div class="final-price">${game.finalPrice}</div>`;
        }

        const imgPos = game.imgPosition ? `style="object-position: ${game.imgPosition};"` : '';

        const gameCard = document.createElement('div');
        gameCard.className = 'offer-card';
        gameCard.innerHTML = `
            <div class="img-wrapper">
                <img src="${game.image}" alt="${game.title}" ${imgPos}>
                <button class="hover-btn" onclick="event.preventDefault(); event.stopPropagation(); addToCart('${game.id}', '${game.title.replace(/'/g, "\\'").replace(/"/g, '&quot;')}');">Mua Ngay</button>
            </div>
            <div class="offer-details">
                <div class="offer-header">${game.title}</div>
                <div class="offer-bottom">
                    <div style="font-size: 11px; color: #7193a6;">Ưu đãi hôm nay</div>
                    ${priceHTML}
                </div>
            </div>
        `;

        // Thêm sự kiện mở trang chi tiết khi bấm vào thẻ Ưu đãi
        gameCard.addEventListener('click', () => {
            window.location.href = `game.htm?id=${game.id}`;
        });

        gameGrid.appendChild(gameCard);
        });
    }

    // --- Dữ liệu Banner Game Nổi Bật ---
    const featuredGames = [
        {
            id: "4",
            title: "Cyberpunk 2077",
            reason: "Hiện đã có mặt",
            discount: "-50%",
            originalPrice: "990.000đ",
            finalPrice: "495.000đ",
            mainImage: "https://gaming-cdn.com/images/products/14769/orig/cyberpunk-2077-ultimate-edition-ultimate-edition-pc-game-gog-com-cover.jpg?v=1748447646",
            screenshots: [
                "https://gaming-cdn.com/images/products/14769/orig/cyberpunk-2077-ultimate-edition-ultimate-edition-pc-game-gog-com-cover.jpg?v=1748447646",
                "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/644eb087007768417a847e52c38eeaf34b57fd12/page_bg_raw.jpg?t=1769690377",
                "https://i.ytimg.com/vi/_Rj0doE_EDM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDUROb9a3RKeOuedr_rW1TiS9oJ5A",
                "https://cdn.mos.cms.futurecdn.net/YvuKkPbZsS2EXzPbWtnvP.jpg"
            ]
        },
        {
            id: "9",
            title: "Red Dead Redemption 2",
            reason: "Bán chạy nhất",
            discount: "-67%",
            originalPrice: "1.000.000đ",
            finalPrice: "330.000đ",
            mainImage: "https://kamikey.com/wp-content/uploads/2025/01/red-dead-redemtion-2.jpg",
            screenshots: [
                "https://kamikey.com/wp-content/uploads/2025/01/red-dead-redemtion-2.jpg",
                "https://external-preview.redd.it/the-making-of-rockstar-games-red-dead-redemption-2-v0-tdn-WALy_ZAFtWxbyZ_LvWt-jMjD7aQpxFQ8plTRmP8.jpg?auto=webp&s=d8f4ae317cea4d7d5e24a3f71e502cf444fb2e61",
                "https://product.hstatic.net/1000154920/product/dia_game_ps4_red_dead_redemption_2_224946b0210044b08951d37dd92d1eff_master.jpg",
                "https://i.guim.co.uk/img/media/bfccc7a55f01a77213a637d0bf88907b4a518ed6/120_0_3600_2160/master/3600.jpg?width=700&quality=85&auto=format&fit=max&s=26ca447be8241582e53ceea1a1aad500"
            ]
        },
        {
            id: "7",
            title: "Hogwarts Legacy",
            reason: "Được đánh giá cao",
            discount: "-40%",
            originalPrice: "1.050.000đ",
            finalPrice: "630.000đ",
            mainImage: "https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch/70010000014724/72ce0a17215521a167c3da579db4cc48a2f7a52eacc81ad985ba20fd6817fdc2",
            screenshots: [
                "https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch/70010000014724/72ce0a17215521a167c3da579db4cc48a2f7a52eacc81ad985ba20fd6817fdc2",
                "https://c4.wallpaperflare.com/wallpaper/114/480/872/hogwarts-legacy-hogwarts-harry-potter-video-game-art-screen-shot-hd-wallpaper-preview.jpg",
                "https://d.player.one/en/full/217618/hogwarts-legacy-upcoming-open-world-rpg-set-1800s.jpg?w=736&f=24153f683c42ccefd5cda7af805b0182",
                "https://4kwallpapers.com/images/walls/thumbs_2t/22210.jpeg"
            ]
        }
    ];

    // --- Chức năng chuyển đổi Banner Game Nổi Bật ---
    const mainBannerImg = document.getElementById('mainBannerImg');
    const screenshots = document.querySelectorAll('.screenshot');
    const featuredTitle = document.getElementById('featuredTitle');
    const featuredReason = document.getElementById('featuredReason');
    const featuredPriceContainer = document.getElementById('featuredPriceContainer');
    
    let currentFeaturedIndex = 0; // Biến lưu vị trí game đang hiển thị

    function loadFeaturedGame(index) {
        const game = featuredGames[index];
        mainBannerImg.src = game.mainImage;
        featuredTitle.textContent = game.title;
        featuredReason.textContent = game.reason;

        let priceHTML = '';
        if (game.discount) {
            priceHTML = `
                <div class="discount-block">
                    <div class="discount-pct">${game.discount}</div>
                    <div class="prices">
                        <div class="original-price">${game.originalPrice}</div>
                        <div class="final-price">${game.finalPrice}</div>
                    </div>
                </div>
            `;
        } else {
            priceHTML = `<div class="final-price">${game.finalPrice}</div>`;
        }
        featuredPriceContainer.innerHTML = priceHTML;

        screenshots.forEach((s, i) => {
            s.setAttribute('data-img', game.screenshots[i]);
            s.style.backgroundImage = `url('${game.screenshots[i]}')`;
            s.style.backgroundSize = 'cover';
            s.textContent = ''; // Xóa chữ hiển thị bên trong (Ảnh 1, Ảnh 2...)
            s.classList.remove('active');
            if (i === 0) s.classList.add('active'); // Mặc định ảnh 1 sáng
        });
    }

    // Mở trang chi tiết khi nhấp vào Ảnh chính của Banner
    if (mainBannerImg) {
        mainBannerImg.style.cursor = 'pointer';
        mainBannerImg.addEventListener('click', () => {
            window.location.href = `game.htm?id=${featuredGames[currentFeaturedIndex].id}`;
        });

    screenshots.forEach((screenshot) => {
        screenshot.addEventListener('mouseenter', function() {
            screenshots.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            
            const newImgSrc = this.getAttribute('data-img');
            if (newImgSrc && mainBannerImg) {
                mainBannerImg.src = newImgSrc;
            }
            resetAutoPlay();
        });
    });

    // Lệnh cho 2 nút bấm mũi tên
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Hàm chuyển sang game tiếp theo
    function nextFeaturedGame() {
        currentFeaturedIndex = (currentFeaturedIndex < featuredGames.length - 1) ? currentFeaturedIndex + 1 : 0;
        loadFeaturedGame(currentFeaturedIndex);
    }

    // Thiết lập tự động chuyển sau 10 giây (10000 ms)
    let autoPlayInterval = setInterval(nextFeaturedGame, 10000);

    // Hàm khởi động lại bộ đếm thời gian khi người dùng tự tương tác
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(nextFeaturedGame, 10000);
    }

    prevBtn.addEventListener('click', () => {
        currentFeaturedIndex = (currentFeaturedIndex > 0) ? currentFeaturedIndex - 1 : featuredGames.length - 1;
        loadFeaturedGame(currentFeaturedIndex);
        resetAutoPlay();
    });

    nextBtn.addEventListener('click', () => {
        nextFeaturedGame();
        resetAutoPlay();
    });
    
    // Khởi tạo hiển thị game đầu tiên khi trang vừa tải xong
    loadFeaturedGame(0);
    }

    // --- Chức năng Thanh trượt (Carousel) cho mục Ưu đãi đặc biệt ---
    const prevOfferBtn = document.getElementById('prevOfferBtn');
    const nextOfferBtn = document.getElementById('nextOfferBtn');
    let currentOfferPage = 0;
    const totalPages = Math.ceil(games.length / 3); // 3 ô một trang

    function updateOfferCarousel() {
        gameGrid.style.transform = `translateX(calc(-${currentOfferPage * 100}% - ${currentOfferPage * 15}px))`;
    }

    if (prevOfferBtn && nextOfferBtn) {
        prevOfferBtn.addEventListener('click', () => {
            currentOfferPage = (currentOfferPage > 0) ? currentOfferPage - 1 : totalPages - 1;
            updateOfferCarousel();
        });

        nextOfferBtn.addEventListener('click', () => {
            currentOfferPage = (currentOfferPage < totalPages - 1) ? currentOfferPage + 1 : 0;
            updateOfferCarousel();
        });
    }

    // --- Chức năng Thanh trượt (Carousel) cho mục Duyệt theo thể loại ---
    const prevCategoryBtn = document.getElementById('prevCategoryBtn');
    const nextCategoryBtn = document.getElementById('nextCategoryBtn');
    const categoryGrid = document.getElementById('categoryGrid');
    
    let currentCategoryPage = 0;
    const totalCategoryPages = 3; // Tổng cộng 12 items / 4 items trên trang

    function updateCategoryCarousel() {
        categoryGrid.style.transform = `translateX(calc(-${currentCategoryPage * 100}% - ${currentCategoryPage * 15}px))`;
    }

    if (prevCategoryBtn && nextCategoryBtn) {
        prevCategoryBtn.addEventListener('click', () => {
            currentCategoryPage = (currentCategoryPage > 0) ? currentCategoryPage - 1 : totalCategoryPages - 1;
            updateCategoryCarousel();
        });

        nextCategoryBtn.addEventListener('click', () => {
            currentCategoryPage = (currentCategoryPage < totalCategoryPages - 1) ? currentCategoryPage + 1 : 0;
            updateCategoryCarousel();
        });
    }

    // --- Chức năng hover cho danh sách Duyệt Danh Mục ---
    const localGamesDatabase = [
        {
            id: "1", tabs: ["list-new"],
            title: "Outworld Station",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1142710/capsule_231x87.jpg",
            rating: "Rất tích cực (12.450)",
            description: "Xây dựng và quản lý trạm không gian độc đáo của riêng bạn. Khám phá các hành tinh bí ẩn và thu thập tài nguyên quý giá trong thiên hà.",
            tags: ["Tự động hóa", "Vũ trụ", "Xây thành", "Mô phỏng"],
            platforms: ["windows"], discount: "-20%", oldPrice: "249.000đ", finalPrice: "199.000đ",
            screenshots: [
                "https://lootlevelchill.com/wp-content/uploads/2025/04/Outworld-Station.webp",
                "https://images.steamusercontent.com/ugc/11310725552437246059/DF325B2975DF8E0EC753ABDECEC98FB2871A5FCD/?imw=1024&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false",
                "https://hot.game/uploads/media/slide_game/0002/94/543ec7bbff1eac28eadf0d8735f1b48f6fc71cc9.jpeg"
            ]
        },
        {
            id: "2", tabs: ["list-new"],
            title: "Adorable Adventures",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/413150/capsule_231x87.jpg",
            rating: "Cực kỳ tích cực (540.210)",
            description: "Một cuộc phiêu lưu nhẹ nhàng, đầy màu sắc với những nhân vật cực kỳ dễ thương. Hãy thư giãn và tận hưởng thế giới bình yên này.",
            tags: ["Khám phá", "Thư giãn", "Giàu màu sắc", "Dễ thương"],
            platforms: ["windows"], discount: "-20%", oldPrice: "450.000đ", finalPrice: "360.000đ",
            screenshots: [
                "https://www.allkeyshop.com/blog/wp-content/uploads/Adorable-Adventures-1.webp",
                "https://lootlevelchill.com/wp-content/uploads/2026/04/Adorable-Adventures-3.webp",
                "https://sm.ign.com/t/ign_pk/video/a/adorable-a/adorable-adventures-official-demo-trailer_b1dt.1280.png"
            ]
        },
        {
            id: "3", tabs: ["list-new"],
            title: "Farming Simulator 25",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2300320/5e70c9e0c96fd0bec13d1f25faa46bd709a19b8b/capsule_616x353.jpg?t=1775646645",
            rating: "Rất tích cực (34.495)",
            description: "Trải nghiệm cuộc sống nông trại chân thực với đồ họa cải tiến, chu kỳ thời tiết và nhiều loại máy móc nông nghiệp tiên tiến mới.",
            tags: ["Mô phỏng", "Mô phỏng nông trại", "Thực tế"],
            platforms: ["windows"], discount: null, oldPrice: null, finalPrice: "570.000đ",
            screenshots: [
                "https://ccdn.g-portal.com/original_webp_FS_25_early_access_weekend_news_header_ac302257b5.webp",
                "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2300320/ss_2e1abd0476a2c8dc282dc57088ab80657718c1a5.1920x1080.jpg?t=1749803684",
                "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3450870/ss_87f4cc5f8f3ecdb94343a046597de22f520591da.1920x1080.jpg?t=1764249659"
            ]
        },
        {
            id: "4", tabs: ["list-new", "list-topsellers"],
            title: "Cyberpunk 2077",
            thumb: "https://gaming-cdn.com/images/products/14769/orig/cyberpunk-2077-ultimate-edition-ultimate-edition-pc-game-gog-com-cover.jpg?v=1748447646",
            rating: "Rất tích cực (567.890)",
            description: "Trở thành lính đánh thuê cyberpunk tại Night City, siêu đô thị cuồng loạn vì quyền lực, sự quyến rũ và thay đổi cơ thể.",
            tags: ["Hành động", "Nhập vai", "Viễn tưởng"],
            platforms: ["windows"], discount: "-50%", oldPrice: "990.000đ", finalPrice: "495.000đ",
            screenshots: [
                "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/644eb087007768417a847e52c38eeaf34b57fd12/page_bg_raw.jpg?t=1769690377",
                "https://i.ytimg.com/vi/_Rj0doE_EDM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDUROb9a3RKeOuedr_rW1TiS9oJ5A",
                "https://cdn.mos.cms.futurecdn.net/YvuKkPbZsS2EXzPbWtnvP.jpg"
            ],
            trailer: "https://www.youtube.com/embed/qIcTM8WXFjk",
            isFeatured: true, featureReason: "Hiện đã có mặt"
        },
        {
            id: "5", tabs: ["list-new", "list-topsellers"],
            title: "Elden Ring",
            thumb: "https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/YMUoJUYNX0xWk6eTKuZLr5Iw.jpg",
            rating: "Cực kỳ tích cực (450.120)",
            description: "Vùng đất Lands Between đang chờ bạn khám phá. Trở thành Elden Lord trong tựa game hành động nhập vai thế giới mở đỉnh cao.",
            tags: ["Nhập vai", "Khó", "Thế giới mở"],
            platforms: ["windows", "playstation"], discount: "-30%", oldPrice: "799.000đ", finalPrice: "559.000đ",
            screenshots: [
                "https://i0.wp.com/thegemsbok.com/wp-content/uploads/2022/04/Elden-Ring-screenshot-with-draconic-tree-sentinel.png?fit=722%2C406&ssl=1",
                "https://cdn.mos.cms.futurecdn.net/x8fMCApSTNBCL6RUnA9ZwP.jpg",
                "https://cdn.tgdd.vn/GameApp/4/273501/Screentshots/elden-ring-tro-thanh-chua-te-elden-o-vung-dat-giua-02-03-2022-0.jpg"
            ],
            trailer: "https://www.youtube.com/embed/E3Huy2cdih0",
            imgPosition: "center 20%"
        },
        {
            id: "6", tabs: ["list-new", "list-topsellers"],
            title: "Baldur's Gate 3",
            thumb: "https://images.wallpapersden.com/image/download/baldur-s-gate-3-gaming-poster_bmVuZmyUmZqaraWkpJRobWllrWdma2U.jpg",
            rating: "Cực kỳ tích cực (520.400)",
            description: "Tập hợp nhóm của bạn và quay trở lại Forgotten Realms trong câu chuyện về tình đồng đội, sự phản bội, sự hy sinh và sinh tồn.",
            tags: ["Nhập vai", "Cốt truyện", "Chiến thuật"],
            platforms: ["windows"], discount: "-10%", oldPrice: "990.000đ", finalPrice: "891.000đ",
            screenshots: [
                "https://sm.pcmag.com/pcmag_au/photo/default/01u6e0flowo77jd3c3p4vaf-18_r766.jpg",
                "https://images.rpgsite.net/image/da49c9a1/127710/original/baldurs-gate-3-2023-08-12-zakrug.jpg",
                "https://cellphones.com.vn/sforum/wp-content/uploads/2023/09/lam-nhai-trang-tron-baldur-s-gate-3-lieu-cac-phap-su-trung-hoa-co-nhung-tay-thumb.jpg"
            ]
        },
        {
            id: "7", tabs: ["list-new"],
            title: "Hogwarts Legacy",
            thumb: "https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch/70010000014724/72ce0a17215521a167c3da579db4cc48a2f7a52eacc81ad985ba20fd6817fdc2",
            rating: "Rất tích cực (210.800)",
            description: "Trải nghiệm thế giới phép thuật thế kỷ 19. Trở thành một học sinh nắm giữ chìa khóa của một bí mật cổ xưa đe dọa xé toạc thế giới phù thủy.",
            tags: ["Phép thuật", "Nhập vai", "Phiêu lưu"],
            platforms: ["windows"], discount: "-40%", oldPrice: "1.050.000đ", finalPrice: "630.000đ",
            screenshots: [
                "https://c4.wallpaperflare.com/wallpaper/114/480/872/hogwarts-legacy-hogwarts-harry-potter-video-game-art-screen-shot-hd-wallpaper-preview.jpg",
                "https://d.player.one/en/full/217618/hogwarts-legacy-upcoming-open-world-rpg-set-1800s.jpg?w=736&f=24153f683c42ccefd5cda7af805b0182",
                "https://4kwallpapers.com/images/walls/thumbs_2t/22210.jpeg"
            ],
            trailer: "https://www.youtube.com/embed/BtyBjOW8sGY",
            isFeatured: true, featureReason: "Được đánh giá cao"
        },
        {
            id: "8", tabs: ["list-new", "list-topsellers"],
            title: "Grand Theft Auto V",
            thumb: "https://cellphones.com.vn/sforum/wp-content/uploads/2021/07/gta-5-5.png",
            rating: "Rất tích cực (1.200.000)",
            description: "Khám phá Los Santos và Quận Blaine trong trải nghiệm thế giới mở đỉnh cao của Rockstar Games.",
            tags: ["Thế giới mở", "Hành động", "Nhiều người chơi"],
            platforms: ["windows", "playstation"], discount: "-63%", oldPrice: "350.000đ", finalPrice: "129.500đ",
            screenshots: [
                "https://cdn-media.sforum.vn/storage/app/media/ctv_seo4/s/ma-cheat-gta-5-1.jpg",
                "https://softbuzz.net/wp-content/uploads/2021/02/Diem-noi-bat-cua-GTA-5.jpg",
                "https://cdn.shopify.com/s/files/1/0556/5795/5430/articles/GTA-Online-Skyline-scaled.jpg?v=1712930007"
            ],
            trailer: "https://www.youtube.com/embed/QkkoHAzjnUs"
        },
        {
            id: "9", tabs: ["list-new"],
            title: "Red Dead Redemption 2",
            thumb: "https://kamikey.com/wp-content/uploads/2025/01/red-dead-redemtion-2.jpg",
            rating: "Cực kỳ tích cực (400.500)",
            description: "Bản hùng ca về cuộc sống ở nước Mỹ thời kỳ sơ khai của những kẻ ngoài vòng pháp luật. Trải nghiệm thế giới mở chân thực.",
            tags: ["Viễn Tây", "Cốt truyện", "Thế giới mở"],
            platforms: ["windows", "playstation"], discount: "-67%", oldPrice: "1.000.000đ", finalPrice: "330.000đ",
            screenshots: [
                "https://external-preview.redd.it/the-making-of-rockstar-games-red-dead-redemption-2-v0-tdn-WALy_ZAFtWxbyZ_LvWt-jMjD7aQpxFQ8plTRmP8.jpg?auto=webp&s=d8f4ae317cea4d7d5e24a3f71e502cf444fb2e61",
                "https://product.hstatic.net/1000154920/product/dia_game_ps4_red_dead_redemption_2_224946b0210044b08951d37dd92d1eff_master.jpg",
                "https://i.guim.co.uk/img/media/bfccc7a55f01a77213a637d0bf88907b4a518ed6/120_0_3600_2160/master/3600.jpg?width=700&quality=85&auto=format&fit=max&s=26ca447be8241582e53ceea1a1aad500"
            ],
            trailer: "https://www.youtube.com/embed/eaW0tYpxyp0",
            isFeatured: true, featureReason: "Bán chạy nhất"
        },
        {
            id: "10", tabs: ["list-new"],
            title: "Sekiro: Shadows Die Twice",
            thumb: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/capsule_616x353.jpg?t=1762888662",
            rating: "Cực kỳ tích cực (150.200)",
            description: "Hóa thân thành 'sói một tay' và đối đầu với những kẻ thù tàn bạo trong Nhật Bản thời Sengoku.",
            tags: ["Khó", "Hành động", "Ninja"],
            platforms: ["windows"], discount: "-50%", oldPrice: "1.290.000đ", finalPrice: "645.000đ",
            screenshots: [
                "https://kamikey.com/wp-content/uploads/2025/01/Sekiro-Shadows-Die-Twice-5.jpg",
                "https://www.activision.com/content/dam/atvi/activision/atvi-touchui/activision/games/game-details/sekiro/shadows-die-twice/sekiro-hero.jpg",
                "https://www.gamereactor.eu/media/80/sekiro_2788033b.jpg"
            ],
            imgPosition: "center top"
        },
        {
            id: "11", tabs: ["list-new", "list-topsellers"],
            title: "Black Myth: Wukong",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg",
            rating: "Áp đảo tích cực (540.231)",
            description: "Tựa game nhập vai hành động dựa trên Tây Du Ký. Đối mặt với những kẻ thù mạnh mẽ và khám phá thế giới thần thoại phương Đông.",
            tags: ["Hành động", "Nhập vai", "Thần thoại", "Souls-like"],
            platforms: ["windows", "playstation"], discount: null, oldPrice: null, finalPrice: "1.299.000đ",
            screenshots: [
                "https://motionbgs.com/media/6470/black-myth-wukong.jpg",
                "https://cdn.dlcompare.com/others_jpg/upload/news/image/ban-mo-rong-black-myth-wukong-se-8d5ba4bd-image-45791a4a1.jpg.webp",
                "https://gamelade.vn/wp-content/uploads/2025/02/black-myth-wukong-main-character_11zon.jpg"
            ],
            trailer: "https://www.youtube.com/embed/nOjsGkX1Ruo"
        },
        {
            id: "12", tabs: ["list-new"],
            title: "God of War Ragnarök",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2322010/header.jpg",
            rating: "Rất tích cực (42.150)",
            description: "Cùng Kratos và Atreus dấn thân vào một hành trình sử thi hoành tráng để tìm kiếm câu trả lời trước khi Ragnarök ập đến.",
            tags: ["Hành động", "Phiêu lưu", "Thần thoại", "Cốt truyện"],
            platforms: ["windows", "playstation"], discount: null, oldPrice: null, finalPrice: "1.499.000đ",
            screenshots: [
                "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2974340/ss_95767d534cd821e4028f3f00efc4b869206f646b.1920x1080.jpg?t=1750949590",
                "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2022/10/god-of-war-ragnarok-snow-area.jpg",
                "https://sm.mashable.com/mashable_in/article/g/god-of-war/god-of-war-ragnarok-plays-it-safe-by-playing-the-hits_z94b.jpg"
            ]
        },
        {
            id: "13", tabs: ["list-popular"],
            title: "Ghost of Tsushima DIRECTOR'S CUT",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2215430/header.jpg",
            rating: "Rất tích cực (34.000)",
            description: "Trở thành Jin Sakai, một Samurai kiên cường bảo vệ đảo Tsushima khỏi cuộc xâm lược của quân Mông Cổ.",
            tags: ["Hành động", "Phiêu lưu", "Thế giới mở", "Khám phá"],
            platforms: ["windows", "playstation"], discount: null, oldPrice: null, finalPrice: "1.490.000đ",
            screenshots: [
                "https://kamikey.com/wp-content/uploads/2025/01/ghosts-of-tsushima-3.jpg",
                "https://file.hstatic.net/200000876749/file/dia_game_ghost_of_tsushima_director_cut_ps5_us_2693ac1970434e5e844df8ca44edd287_1024x1024.jpg",
                "https://cdn2.unrealengine.com/egs-ghostoftsushima-suckerpunchproductions-g1a-00-1920x1080-2ed0a8390056.jpg?resize=1&w=480&h=270&quality=medium"
            ]
        },
        {
            id: "14", tabs: ["list-popular"],
            title: "The Witcher 3: Wild Hunt",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
            rating: "Áp đảo tích cực (700.500)",
            description: "Vào vai thợ săn quái vật Geralt xứ Rivia trong một thế giới mở khổng lồ đầy rẫy hiểm nguy và bí ẩn.",
            tags: ["Thế giới mở", "Nhập vai", "Cốt truyện hay"],
            platforms: ["windows"], discount: null, oldPrice: null, finalPrice: "800.000đ",
            screenshots: [
                "https://www.thewitcher.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2F1.4c59601c.jpg&w=3840&q=75",
                "https://i.guim.co.uk/img/static/sys-images/Guardian/Pix/pictures/2015/5/13/1431520130189/8bfad8ae-5a24-4617-988e-ccafee83324f-1020x612.jpeg?width=700&quality=85&auto=format&fit=max&s=8a7d3e78ea1329d9442f2b175bc7eb14",
                "https://cdn.arstechnica.net/wp-content/uploads/2015/05/witcher3-2015-05-26-11-05-35-05.jpg"
            ]
        },
        {
            id: "15", tabs: ["list-popular"],
            title: "Horizon Zero Dawn Complete Edition",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1151640/header.jpg",
            rating: "Rất tích cực (95.000)",
            description: "Khám phá một thế giới hậu tận thế rực rỡ, nơi máy móc khổng lồ thống trị Trái đất.",
            tags: ["Thế giới mở", "Hành động", "Nữ chính"],
            platforms: ["windows", "playstation"], discount: null, oldPrice: null, finalPrice: "1.150.000đ",
            screenshots: [
                "https://images-na.ssl-images-amazon.com/images/I/81yFMsUsrcS.jpg",
                "https://kamikey.com/wp-content/uploads/2025/01/Horizon-Zero-Dawn%E2%84%A2-Complete-Edition-2.jpg",
                "https://www.cgmagonline.com/wp-content/uploads/2020/08/auto-draft-379.jpg"
            ]
        },
        {
            id: "16", tabs: ["list-popular"],
            title: "Marvel’s Spider-Man Remastered",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817070/header.jpg",
            rating: "Áp đảo tích cực (65.200)",
            description: "Đu tơ qua các tòa nhà tại New York và chiến đấu chống lại tội phạm trong vai Peter Parker.",
            tags: ["Siêu anh hùng", "Thế giới mở", "Hành động"],
            platforms: ["windows", "playstation"], discount: null, oldPrice: null, finalPrice: "1.399.000đ",
            screenshots: [
                "https://rog.asus.com/media/169630374780.jpg",
                "https://hoanghamobile.com/tin-tuc/wp-content/uploads/2024/05/spider-man-1.jpg",
                "https://static.voidu.com/cdn-cgi/image/format=webp,fit=cover,width=891,height=497/images/thumbs/0146165_marvels-spider-man-remastered-tr.jpeg"
            ]
        },
        {
            id: "17", tabs: ["list-popular"],
            title: "Persona 5 Royal",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1687950/header.jpg",
            rating: "Áp đảo tích cực (40.500)",
            description: "Đeo mặt nạ lên và gia nhập Phantom Thieves of Hearts để đánh cắp những ham muốn thối nát, giải cứu xã hội.",
            tags: ["Nhập vai", "Cốt truyện hay", "Anime"],
            platforms: ["windows"], discount: null, oldPrice: null, finalPrice: "1.490.000đ",
            screenshots: [
                "https://thethirstymage.com/wp-content/uploads/2020/06/persona5royal.jpg",
                "https://klardendum.com/wp-content/uploads/2023/07/persona5r1.jpg",
                "https://sm.pcmag.com/pcmag_au/review/p/persona-5-/persona-5-royal-for-pc_ms18.jpg"
            ]
        },
        {
            id: "18", tabs: ["list-offers"],
            title: "Resident Evil 4",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg",
            rating: "Áp đảo tích cực (120.000)",
            description: "Sống sót qua nỗi kinh hoàng tột độ khi đặc vụ Leon S. Kennedy thực hiện nhiệm vụ giải cứu con gái tổng thống.",
            tags: ["Kinh dị sinh tồn", "Hành động", "Bắn súng"],
            platforms: ["windows", "playstation"], discount: "-25%", oldPrice: "1.015.000đ", finalPrice: "761.000đ",
            screenshots: [
                "https://static.voidu.com/cdn-cgi/image/format=webp,fit=cover,width=891,height=497/images/thumbs/0185564_resident-evil-4-separate-ways-row.jpeg",
                "https://tedishop.vn/wp-content/uploads/2025/03/Resident-Evil-4-5-Tedi-Shop.jpg",
                "https://images.purexbox.com/482f6f194e5ae/resident-evil-4-fans-should-be-well-served-by-requiems-third-person-action-next-month.large.jpg"
            ]
        },
        {
            id: "19", tabs: ["list-offers"],
            title: "Dead Space",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1693980/header.jpg",
            rating: "Rất tích cực (45.300)",
            description: "Kiệt tác kinh dị sinh tồn khoa học viễn tưởng đã trở lại, được làm lại hoàn toàn để mang đến trải nghiệm sâu sắc.",
            tags: ["Kinh dị", "Viễn tưởng", "Hành động"],
            platforms: ["windows"], discount: "-50%", oldPrice: "990.000đ", finalPrice: "495.000đ",
            screenshots: [
                "https://media.npr.org/assets/img/2023/01/26/after_wide-528de23c12ec60aa43e7ee1123a006aad8552ba5.jpeg",
                "https://invader.be/wp-content/uploads/2023/02/dead-space-review-8.jpg",
                "https://static0.srcdn.com/wordpress/wp-content/uploads/2024/12/dead-space-4-characters-and-imagery.jpg"
            ]
        },
        {
            id: "20", tabs: ["list-offers"],
            title: "Monster Hunter: World",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/582010/header.jpg",
            rating: "Rất tích cực (300.000)",
            description: "Tham gia vào các cuộc săn lùng quái vật khổng lồ trong một hệ sinh thái sống động.",
            tags: ["Săn thú", "Nhập vai hành động", "Nhiều người chơi"],
            platforms: ["windows"], discount: "-67%", oldPrice: "700.000đ", finalPrice: "231.000đ",
            screenshots: [
                "https://cdn.tgdd.vn/GameApp/4/237211/Screentshots/monster-hunter-world-12-04-2021-0.jpg",
                "https://cdn.tgdd.vn/GameApp/4/237211/Screentshots/monster-hunter-world-12-04-2021-6.jpg",
                "https://images.squarespace-cdn.com/content/v1/55ef0e29e4b099e22cdc9eea/1517252214646-R4I0JFQ491RGRVR52MWF/Monster+Hunter_+World_20180128213507.jpg"
            ]
        },
        {
            id: "21", tabs: ["list-offers"],
            title: "Devil May Cry 5",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/header.jpg",
            rating: "Áp đảo tích cực (150.000)",
            description: "Sự trở lại của những thợ săn quỷ huyền thoại trong những pha hành động điên cuồng, phong cách.",
            tags: ["Hành động", "Hack and Slash", "Nhạc hay"],
            platforms: ["windows"], discount: "-67%", oldPrice: "700.000đ", finalPrice: "231.000đ",
            screenshots: [
                "https://hoanghamobile.com/tin-tuc/wp-content/uploads/2024/07/devil-may-cry-5-1.jpg",
                "https://www.pluggedin.com/wp-content/uploads/2020/01/Devil_May_Cry_5__Large-1024x587.jpg",
                "https://cdn.tgdd.vn/GameApp/4/241082/Screentshots/devil-may-cry-5-tam-man-su-that-game-nhap-vai-nhat-ban-01-06-2021-0.jpg"
            ]
        },
        {
            id: "22", tabs: ["list-offers"],
            title: "Final Fantasy VII Remake Intergrade",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1462040/header.jpg",
            rating: "Rất tích cực (35.000)",
            description: "Bản làm lại tuyệt đẹp của tựa game nhập vai huyền thoại, đưa bạn đến thành phố Midgar công nghệ cao.",
            tags: ["Nhập vai", "Cốt truyện hay", "Hành động"],
            platforms: ["windows", "playstation"], discount: "-50%", oldPrice: "1.799.000đ", finalPrice: "899.500đ",
            screenshots: [
                "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1462040/ss_4ca5527376f92608407cd5417abccb5c87e742df.600x338.jpg",
                "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1462040/ss_fbcaed77d94f275e533e4b7b3019808d4b3df389.600x338.jpg",
                "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1462040/ss_d19a27c08df8b1d9bf55d911b3bc624a0d9e798f.600x338.jpg"
            ]
        },
        {
            id: "23", tabs: ["list-popular", "list-new"],
            title: "Helldivers 2",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/553850/header.jpg",
            rating: "Rất tích cực (500.000)",
            description: "Chiến đấu vì tự do trong một thiên hà thù địch. Bắn súng góc nhìn thứ ba nhiều người chơi hoành tráng.",
            tags: ["Hành động", "Nhiều người chơi", "Bắn súng"],
            platforms: ["windows", "playstation"], discount: null, oldPrice: null, finalPrice: "999.000đ",
            screenshots: [
                "https://i.ytimg.com/vi/1Ihs5xS0NKM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBtMqiDRViT73EzvOhdtgxz8XLHNA",
                "https://cellphones.com.vn/sforum/wp-content/uploads/2024/03/danh-gia-helldivers-2-nhung-chien-binh-dia-nguc-thumb.jpg",
                "https://m.media-amazon.com/images/I/81unNQCis5L.jpg"
            ],
            trailer: "https://www.youtube.com/embed/S9STizATKjE"
        },
        {
            id: "24", tabs: ["list-popular", "list-topsellers"],
            title: "Palworld",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/header.jpg",
            rating: "Rất tích cực (280.000)",
            description: "Bắt những sinh vật bí ẩn gọi là 'Pal', sử dụng chúng để chiến đấu, xây dựng, làm ruộng hoặc làm việc trong nhà máy.",
            tags: ["Sinh tồn", "Thế giới mở", "Mô phỏng"],
            platforms: ["windows"], discount: "-10%", oldPrice: "385.000đ", finalPrice: "346.500đ",
            screenshots: [
                "https://hoanghamobile.com/tin-tuc/wp-content/uploads/2025/07/palworld-tieng-viet.jpg",
                "https://www.topgear.com/sites/default/files/2024/01/Palworld.jpg",
                "https://images2.thanhnien.vn/528068263637045248/2024/1/21/ss1e47bb8bbfaaaf3282bfb5d253378832b55c4e56-1705852215683-1705852216690924326252.jpg"
            ]
        },
        {
            id: "25", tabs: ["list-topsellers", "list-popular"],
            title: "Counter-Strike 2",
            thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/header.jpg",
            rating: "Rất tích cực (7.800.000)",
            description: "Counter-Strike 2 là bước nhảy vọt kỹ thuật lớn nhất trong lịch sử dòng game Counter-Strike.",
            tags: ["eSports", "Bắn súng", "Chiến thuật"],
            platforms: ["windows"], discount: null, oldPrice: null, finalPrice: "Miễn phí",
            screenshots: [
                "https://d1q3zw97enxzq2.cloudfront.net/images/Counter-Strike_2_System_Requirem.width-1500.format-webp.webp",
                "https://cdn.mos.cms.futurecdn.net/TDXs4Ga65tEvusUDd47zE9.jpg",
                "https://cdn-media.sforum.vn/storage/app/media/wp-content/uploads/2023/03/counter-strike-2-1.jpg"
            ],
            trailer: "https://www.youtube.com/embed/c80QM-cbqqM"
        }
    ];

    // Danh sách 25 game để bạn tự điền link trailer (Dùng dạng https://www.youtube.com/embed/...)
    const missingTrailers = {
        "1": "https://www.youtube.com/embed/HR79MZLIN6U", // Outworld Station
        "2": "https://www.youtube.com/embed/hSM4ljslH_s", // Adorable Adventures
        "3": "https://www.youtube.com/embed/KcbqQcCn0qU", // Farming Simulator 25
        "4": "https://www.youtube.com/embed/qIcTM8WXFjk", // Cyberpunk 2077
        "5": "https://www.youtube.com/embed/E3Huy2cdih0", // Elden Ring
        "6": "https://www.youtube.com/embed/1T22wNvoNiU", // Baldur's Gate 3
        "7": "https://www.youtube.com/embed/BtyBjOW8sGY", // Hogwarts Legacy
        "8": "https://www.youtube.com/embed/QkkoHAzjnUs", // Grand Theft Auto V
        "9": "https://www.youtube.com/embed/gmA6MrX81z4", // Red Dead Redemption 2
        "10": "https://www.youtube.com/embed/4OgoTZXPACo", // Sekiro: Shadows Die Twice
        "11": "https://www.youtube.com/embed/u83VdXAVq08", // Black Myth: Wukong
        "12": "https://www.youtube.com/embed/hfJ4Km46A-0", // God of War Ragnarök
        "13": "https://www.youtube.com/embed/A5gVt028Hww", // Ghost of Tsushima DIRECTOR'S CUT
        "14": "https://www.youtube.com/embed/c0i88t0Kacs", // The Witcher 3: Wild Hunt
        "15": "https://www.youtube.com/embed/VNd7tpPzmzE", // Horizon Zero Dawn Complete Edition
        "16": "https://www.youtube.com/embed/mrT5q5xXb7Y", // Marvel’s Spider-Man Remastered
        "17": "https://www.youtube.com/embed/SKpSpvFCZRw", // Persona 5 Royal
        "18": "https://www.youtube.com/embed/Id2EaldBaWw", // Resident Evil 4
        "19": "https://www.youtube.com/embed/ctQl9wa3ydE", // Dead Space
        "20": "https://www.youtube.com/embed/7paWNhKkX38", // Monster Hunter: World
        "21": "https://www.youtube.com/embed/KMSGj9Y2T9Q", // Devil May Cry 5
        "22": "https://www.youtube.com/embed/El_tG6PyHic", // Final Fantasy VII Remake Intergrade
        "23": "https://www.youtube.com/embed/S9STizATKjE", // Helldivers 2
        "24": "https://www.youtube.com/embed/D9w97KSEAOo", // Palworld
        "25": "https://www.youtube.com/embed/_y9MpNcAitQ"  // Counter-Strike 2
    };
    localGamesDatabase.forEach(game => {
        if (missingTrailers[game.id] && missingTrailers[game.id] !== "") {
            game.trailer = missingTrailers[game.id];
        }
    });

    // Sử dụng trực tiếp danh sách 22 game có sẵn trong file để hiển thị ngay lập tức
    let allGamesDatabase = [...localGamesDatabase];

    /* --- TẠM ẨN KẾT NỐI FIREBASE ĐỂ WEB HIỂN THỊ GAME NGAY LẬP TỨC ---
    // (Nếu bạn chưa cấu hình API Key thật của Firebase, lệnh tải dữ liệu sẽ bị lỗi làm web trống trơn. 
    //  Khi nào bạn tạo xong Firebase thật, hãy xóa khối comment này đi để dùng lại đám mây nhé!)
    //
    // async function uploadToFirebase() {
    //     console.log("Bắt đầu đẩy dữ liệu lên Firebase đám mây...");
    //     for (const game of localGamesDatabase) {
    //         await db.collection("games").doc(game.id).set(game);
    //     }
    //     console.log("Tải xong! Hãy mở Firestore Database trên trình duyệt để kiểm tra nhé.");
    // }
    //
    // const querySnapshot = await db.collection("games").get();
    // querySnapshot.forEach((doc) => {
    //     allGamesDatabase.push(doc.data());
    // });
    // allGamesDatabase.sort((a, b) => parseInt(a.id) - parseInt(b.id)); 
    ------------------------------------------------------------------ */

    // Hàm tự động Render (Vẽ HTML) toàn bộ danh sách 22 games vào 4 Tab tương ứng
    function renderGameLists() {
        const listContainers = {
            "list-new": document.getElementById('list-new'),
            "list-topsellers": document.getElementById('list-topsellers'),
            "list-popular": document.getElementById('list-popular'),
            "list-offers": document.getElementById('list-offers')
        };

        allGamesDatabase.forEach(game => {
            let platformsHTML = '';
            if (game.platforms.includes("windows")) platformsHTML += '<img class="platform-icon" src="https://logos-world.net/wp-content/uploads/2020/12/Windows-New-Logo.png" alt="Windows">';
            if (game.platforms.includes("playstation")) platformsHTML += '<img class="platform-icon" src="https://logos-world.net/wp-content/uploads/2020/11/PlayStation-Logo.png" alt="PlayStation">';

            let priceHTML = '';
            if (game.discount) {
                priceHTML = `<div class="discount">${game.discount}</div><div class="price-wrap"><div class="old-price">${game.oldPrice}</div><div class="final-price">${game.finalPrice}</div></div>`;
            } else {
                priceHTML = `<div class="price-wrap"><div class="final-price">${game.finalPrice}</div></div>`;
            }

            const gameHTML = `
                <div class="game-item" data-game="${game.id}">
                    <div class="img-wrapper">
                        <img src="${game.thumb}" class="game-img" alt="${game.title}">
                        <button class="hover-btn" onclick="event.preventDefault(); event.stopPropagation(); addToCart('${game.id}', '${game.title.replace(/'/g, "\\'").replace(/"/g, '&quot;')}');">Mua Ngay</button>
                    </div>
                    <div class="game-info">
                        <div class="g-name">${game.title}</div>
                        <div class="g-tags">${game.tags.join(', ')}</div>
                    </div>
                    <div class="g-price-block">
                        <div class="platforms">${platformsHTML}</div>
                        ${priceHTML}
                    </div>
                </div>
            `;

            // Tự động nhét game vào các Tab được định nghĩa trong mảng 'tabs' của game đó
            game.tabs.forEach(tabId => {
                if (listContainers[tabId]) listContainers[tabId].insertAdjacentHTML('beforeend', gameHTML);
            });
        });
    }
    
    // Chạy hàm tạo giao diện ngay lập tức
    if (document.getElementById('list-new')) {
        renderGameLists();
    }

    const listItems = document.querySelectorAll('.game-item');
    const pTitle = document.getElementById('p-title');
    const pRating = document.querySelector('.p-rating');
    const pTagsContainer = document.querySelector('.p-tags-container');
    const pScreenshots = document.querySelectorAll('.p-screenshots img');
    const pDesc = document.getElementById('p-desc');

    listItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            document.querySelectorAll('.game-item').forEach(el => el.classList.remove('active-hover'));
            item.classList.add('active-hover');
            
            const gameId = item.getAttribute('data-game');
            const data = allGamesDatabase.find(g => g.id === gameId);
            
            if (data) {
                pTitle.textContent = data.title;
                pRating.textContent = data.rating;
                if(pDesc && data.description) pDesc.textContent = data.description;
                
                pTagsContainer.innerHTML = data.tags.map(tag => `<span>${tag}</span>`).join('');
                
                pScreenshots.forEach((img, index) => {
                    if (data.screenshots[index]) img.src = data.screenshots[index];
                });
            }
        });

        // Thêm sự kiện click để mở trang chi tiết game
        item.addEventListener('click', () => {
            const gameId = item.getAttribute('data-game');
            window.location.href = `game.htm?id=${gameId}`;
        });
    });

    // Tự động bật sáng (hover) game đầu tiên của danh sách Mới & Đang nổi khi load trang
    const firstItemNew = document.querySelector('#list-new .game-item');
    if (firstItemNew) firstItemNew.dispatchEvent(new Event('mouseenter'));

    // --- Chức năng Tab cho Danh sách Game ---
    const tabs = document.querySelectorAll('.tab');
    const gameLists = document.querySelectorAll('.game-list');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-target');
            if (!targetId) return; // Bỏ qua nếu tab chưa có dữ liệu

            // Cập nhật tab active
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Ẩn tất cả danh sách và hiện danh sách mục tiêu
            gameLists.forEach(list => list.style.display = 'none');
            const targetList = document.getElementById(targetId);
            if (targetList) {
                targetList.style.display = 'block';
                
                // Tự động kích hoạt hiệu ứng di chuột cho game đầu tiên của danh sách mới
                const firstItem = targetList.querySelector('.game-item');
                if (firstItem) firstItem.dispatchEvent(new Event('mouseenter'));
            }
        });
    });

    // --- Chức năng Tìm kiếm (Live Search) ---
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const allGameItems = document.querySelectorAll('.game-item');

    // Thu thập danh sách game độc nhất từ giao diện
    const uniqueGames = [];
    const seenIds = new Set();
    
    allGameItems.forEach(item => {
        const gameId = item.getAttribute('data-game');
        if (!seenIds.has(gameId)) {
            seenIds.add(gameId);
            const gameData = allGamesDatabase.find(g => g.id === gameId);
            uniqueGames.push({
                id: gameId,
                title: gameData.title,
                price: gameData.finalPrice,
                imgSrc: gameData.thumb,
                element: item // Tham chiếu tới thẻ HTML gốc
            });
        }
    });

    if (searchInput && searchResults) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            searchResults.innerHTML = '';
            
            if (query === '') {
                searchResults.style.display = 'none';
                return;
            }

            const matches = uniqueGames.filter(game => game.title.toLowerCase().includes(query));

        if (matches.length > 0) {
            matches.forEach(game => {
                const resultItem = document.createElement('div');
                resultItem.className = 'search-item';
                resultItem.innerHTML = `
                    <img src="${game.imgSrc}" alt="${game.title}">
                    <div class="search-item-info">
                        <div class="search-item-title">${game.title}</div>
                        <div class="search-item-price">${game.price}</div>
                    </div>
                `;
                
                // Click vào kết quả tìm kiếm sẽ tự động mở trang chi tiết
                resultItem.addEventListener('click', () => {
                    window.location.href = `game.htm?id=${game.id}`;
                });

                searchResults.appendChild(resultItem);
            });
        } else {
            searchResults.innerHTML = '<div style="padding: 15px; color: #acb2b8; font-size: 13px; text-align: center;">Không tìm thấy kết quả nào.</div>';
        }
        
        searchResults.style.display = 'block';
    });
    }

    // Ẩn bảng kết quả khi click ra vị trí khác trên màn hình
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });

    // --- Chức năng Lọc Game Theo Thể Loại ---
    const categoryTriggers = document.querySelectorAll('.category-card, .sidebar-category');
    const tabCategory = document.getElementById('tab-category');
    const listCategory = document.getElementById('list-category');

    categoryTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const category = trigger.getAttribute('data-category');
            if (!category) return;
            // Chuyển hướng sang trang thể loại riêng biệt
            window.location.href = `category.htm?cat=${encodeURIComponent(category)}`;
        });
    });

    // --- Chức năng Ngăn kéo Thẻ Quà Tặng ---
    const giftCards = document.querySelectorAll('.gift-card');
    const giftCardDrawer = document.getElementById('giftCardDrawer');
    const giftCardOverlay = document.getElementById('giftCardOverlay');
    const closeGiftDrawerBtn = document.getElementById('closeGiftDrawerBtn');

    if (giftCardDrawer && giftCards.length > 0) {
        giftCards.forEach(card => {
            card.addEventListener('click', () => {
                giftCardDrawer.classList.add('open');
                giftCardOverlay.classList.add('open');
            });
        });

        closeGiftDrawerBtn.addEventListener('click', () => { 
            giftCardDrawer.classList.remove('open'); 
            giftCardOverlay.classList.remove('open'); 
        });
        giftCardOverlay.addEventListener('click', () => {
            giftCardDrawer.classList.remove('open');
            giftCardOverlay.classList.remove('open');
        });
    }

    // --- Chuyển hướng Giỏ Hàng ---
    const cartContainer = document.getElementById('cartContainer');

    if (cartContainer) {
        cartContainer.addEventListener('click', () => {
            window.location.href = 'cart.htm';
        });
    }

    // --- Chức năng Dropdown Ngôn Ngữ ---
    const languageBtn = document.getElementById('languageBtn');
    const languageDropdown = document.getElementById('languageDropdown');

    if (languageBtn && languageDropdown) {
        languageBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            languageDropdown.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!languageDropdown.contains(e.target) && e.target !== languageBtn) {
                languageDropdown.classList.remove('show');
            }
        });
    }

    // --- Chức năng Thanh Recommend (Dropdown) thay vì cuộn trang ---
    const recommendNavBtn = document.getElementById('recommendNavBtn');
    const recommendDropdown = document.getElementById('recommendDropdown');
    const recommendDropdownGrid = document.getElementById('recommendDropdownGrid');

    if (recommendNavBtn && recommendDropdown && recommendDropdownGrid) {
        // Tự động tìm và gợi ý 3 game có đánh giá tốt nhất (Cực kỳ hoặc Áp đảo)
        const recGames = allGamesDatabase.filter(g => g.rating.includes('Cực kỳ') || g.rating.includes('Áp đảo')).slice(0, 3);
        
        recGames.forEach(game => {
            const el = document.createElement('a');
            el.href = `game.htm?id=${game.id}`;
            el.className = 'rec-item';
            el.innerHTML = `
                <img src="${game.thumb}" alt="${game.title}">
                <div class="rec-info">
                    <div class="rec-title">${game.title}</div>
                    <div class="rec-price">${game.finalPrice}</div>
                </div>
            `;
            recommendDropdownGrid.appendChild(el);
        });

        recommendNavBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            recommendDropdown.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!recommendDropdown.contains(e.target) && e.target !== recommendNavBtn) {
                recommendDropdown.classList.remove('show');
            }
        });
    }

    // --- Chức năng Ẩn/Hiện thanh Header khi cuộn trang ---
    let lastScrollTop = 0;
    const globalHeader = document.querySelector('.global-header');
    const storeNav = document.querySelector('.store-nav');

    window.addEventListener('scroll', () => {
        let scrollTop = window.scrollY || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop && scrollTop > 150) {
            if (globalHeader) globalHeader.classList.add('hidden');
            if (storeNav) storeNav.classList.add('hidden');
        } else {
            if (globalHeader) globalHeader.classList.remove('hidden');
            if (storeNav) storeNav.classList.remove('hidden');
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // Tránh giá trị âm gây lỗi
    });

    // --- Chức năng Đăng Nhập ---
    const showLoginBtn = document.getElementById('showLoginBtn');
    const loginForm = document.getElementById('loginForm');
    const userMenuContainer = document.getElementById('userMenuContainer');
    const loggedUserName = document.getElementById('loggedUserName');
    const userDropdown = document.getElementById('userDropdown');
    const logoutBtn = document.getElementById('logoutBtn');

    let currentUser = localStorage.getItem('xsteam_user');

    function checkLoginState() {
        if (currentUser) {
            if (showLoginBtn) showLoginBtn.style.display = 'none';
            if (userMenuContainer) {
                userMenuContainer.style.display = 'inline-block';
                loggedUserName.textContent = currentUser + ' ▾';
            }
        } else {
            if (showLoginBtn) showLoginBtn.style.display = 'inline-block';
            if (userMenuContainer) userMenuContainer.style.display = 'none';
        }
    }
    
    checkLoginState();

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            if (username.trim() !== '') {
                currentUser = username;
                localStorage.setItem('xsteam_user', currentUser);
                showToast(`Chào mừng <strong>${currentUser}</strong> đã quay lại!`, 'success');
                setTimeout(() => { window.location.href = 'index.htm'; }, 1000);
            }
        });
    }

    if (loggedUserName && userDropdown) {
        loggedUserName.addEventListener('click', (e) => { e.stopPropagation(); userDropdown.classList.toggle('show'); });
        document.addEventListener('click', (e) => { if (!userDropdown.contains(e.target) && e.target !== loggedUserName) userDropdown.classList.remove('show'); });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => { localStorage.removeItem('xsteam_user'); currentUser = null; checkLoginState(); showToast('Đã đăng xuất thành công!', 'success'); });
    }

    // --- Chức năng Thanh Danh mục (Dropdown) ---
    const categoryNavBtn = document.getElementById('categoryNavBtn');
    const categoryDropdown = document.getElementById('categoryDropdown');

    if (categoryNavBtn && categoryDropdown) {
        categoryNavBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            categoryDropdown.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!categoryDropdown.contains(e.target) && e.target !== categoryNavBtn) {
                categoryDropdown.classList.remove('show');
            }
        });
    }
});