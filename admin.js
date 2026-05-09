// 🔴 COPY LẠI ĐOẠN CONFIG TỪ FILE xsteam.js CỦA BẠN VÀO ĐÂY:
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {
    const addGameForm = document.getElementById('addGameForm');
    const gamesTableBody = document.getElementById('gamesTableBody');

    // Tải danh sách game từ Firebase
    async function loadGames() {
        gamesTableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Đang tải dữ liệu từ đám mây...</td></tr>';
        const snapshot = await db.collection("games").get();
        gamesTableBody.innerHTML = '';
        
        let games = [];
        snapshot.forEach(doc => games.push(doc.data()));
        games.sort((a, b) => parseInt(a.id) - parseInt(b.id)); // Sắp xếp theo ID

        games.forEach(game => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="width: 50px;">${game.id}</td>
                <td style="width: 140px;"><img src="${game.thumb}" style="width: 120px; height: 50px; object-fit: cover; border-radius: 3px;"></td>
                <td><strong>${game.title}</strong><br><span style="font-size: 12px; color: #8ca2ad;">${game.tabs.join(', ')}</span></td>
                <td>${game.finalPrice}</td>
                <td style="width: 80px;"><button class="btn btn-danger" onclick="deleteGame('${game.id}')">Xóa</button></td>
            `;
            gamesTableBody.appendChild(tr);
        });
    }

    // Xử lý Thêm game mới
    addGameForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const newGame = {
            id: document.getElementById('gId').value,
            title: document.getElementById('gTitle').value,
            thumb: document.getElementById('gThumb').value,
            rating: document.getElementById('gRating').value,
            description: document.getElementById('gDesc').value,
            tags: document.getElementById('gTags').value.split(',').map(t => t.trim()).filter(t => t !== ""),
            finalPrice: document.getElementById('gFinalPrice').value,
            trailer: document.getElementById('gTrailer').value || null,
            tabs: document.getElementById('gTabs').value.split(',').map(t => t.trim()).filter(t => t !== ""),
            platforms: ["windows"], // Mặc định là windows
            discount: null, oldPrice: null, screenshots: [] // Tạm thời để trống (không có ảnh xem trước lớn)
        };

        await db.collection("games").doc(newGame.id).set(newGame);
        alert("Thêm game thành công!");
        addGameForm.reset();
        loadGames();
    });

    // Hàm xóa game
    window.deleteGame = async (id) => {
        if(confirm(`Bạn có chắc muốn xóa game ID: ${id} không?`)) {
            await db.collection("games").doc(id).delete();
            loadGames();
        }
    }

    loadGames();
});