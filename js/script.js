// Helper function to handle modals
function setupModals() {
    const btnLupa = document.getElementById('btnLupaPassword');
    const btnDaftar = document.getElementById('btnDaftar');
    const modalLupa = document.getElementById('modalLupaPassword');
    const modalDaftar = document.getElementById('modalDaftar');
    const closeBtns = document.querySelectorAll('.close-modal');

    if (btnLupa) {
        btnLupa.onclick = (e) => {
            e.preventDefault();
            modalLupa.style.display = "block";
        };
    }

    if (btnDaftar) {
        btnDaftar.onclick = (e) => {
            e.preventDefault();
            modalDaftar.style.display = "block";
        };
    }

    closeBtns.forEach(btn => {
        btn.onclick = () => {
            if (modalLupa) modalLupa.style.display = "none";
            if (modalDaftar) modalDaftar.style.display = "none";
        };
    });

    window.onclick = (event) => {
        if (event.target == modalLupa) modalLupa.style.display = "none";
        if (event.target == modalDaftar) modalDaftar.style.display = "none";
    };
}

// Login Logic
function setupLogin() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Changed 'users' to 'dataPengguna' based on new data.js
        const user = dataPengguna.find(u => u.email === email && u.password === password);

        if (user) {
            // Store user name for greeting if needed
            localStorage.setItem('loggedInUser', user.nama);
            window.location.href = 'dashboard.html';
        } else {
            alert("email/password yang anda masukkan salah");
        }
    });
}

// Tracking Logic
function setupTracking() {
    const btnCari = document.getElementById('btnCariDO');
    const inputDO = document.getElementById('inputDO');
    const resultDiv = document.getElementById('trackingResult');
    const noDataDiv = document.getElementById('noDataFound');

    if (!btnCari) return;

    btnCari.addEventListener('click', () => {
        const doNumber = inputDO.value.trim();
        // dataTracking is now an object keyed by DO number
        const data = dataTracking[doNumber];

        if (data) {
            resultDiv.style.display = "block";
            noDataDiv.style.display = "none";

            document.getElementById('displayDO').innerText = data.nomorDO;
            document.getElementById('displayStatus').innerText = data.status;
            document.getElementById('displayName').innerText = data.nama;
            document.getElementById('displayNIM').innerText = doNumber; // Using DO number as ID/NIM reference
            document.getElementById('displayPaket').innerText = data.ekspedisi || "Reguler";
            document.getElementById('displayPembayaran').innerText = data.total;
            document.getElementById('displayAlamat').innerText = data.paket; // Assuming 'paket' here refers to destination code or similar

            const timeline = document.getElementById('trackingTimeline');
            timeline.innerHTML = '';
            
            // data.perjalanan replaces data.history
            data.perjalanan.forEach(item => {
                const timelineItem = document.createElement('div');
                timelineItem.className = 'timeline-item';
                timelineItem.innerHTML = `
                    <div class="timeline-date">${item.waktu}</div>
                    <div class="timeline-status">${item.keterangan}</div>
                `;
                timeline.appendChild(timelineItem);
            });
        } else {
            resultDiv.style.display = "none";
            noDataDiv.style.display = "block";
        }
    });
}

// Stock Logic
function setupStock() {
    const tableBody = document.getElementById('stokTableBody');
    if (!tableBody) return;

    // Load initial data
    function renderTable() {
        tableBody.innerHTML = '';
        dataBahanAjar.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><img src="${item.cover}" alt="${item.namaBarang}" style="width: 50px; height: auto; border-radius: 4px;"></td>
                <td>${item.kodeLokasi}</td>
                <td>${item.kodeBarang}</td>
                <td>${item.namaBarang}</td>
                <td>${item.jenisBarang}</td>
                <td>${item.edisi}</td>
                <td>${item.stok}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    renderTable();

    // Add new stock logic
    const btnAdd = document.getElementById('btnAddStok');
    btnAdd.addEventListener('click', () => {
        const kodeLokasi = document.getElementById('newKodeLokasi').value;
        const kodeBarang = document.getElementById('newKodeBarang').value;
        const namaBarang = document.getElementById('newNamaBarang').value;
        const jenis = document.getElementById('newJenis').value;
        const edisi = document.getElementById('newEdisi').value;
        const stok = document.getElementById('newStok').value;

        if (!kodeLokasi || !kodeBarang || !namaBarang || !stok) {
            alert("Harap isi semua data penting!");
            return;
        }

        const newItem = {
            kodeLokasi,
            kodeBarang,
            namaBarang,
            jenisBarang: jenis,
            edisi,
            stok: parseInt(stok),
            cover: "assets/img/img/pengantar_komunikasi.jpg" // Placeholder for new entries
        };

        dataBahanAjar.push(newItem);
        renderTable();

        // Clear inputs
        document.getElementById('newKodeLokasi').value = '';
        document.getElementById('newKodeBarang').value = '';
        document.getElementById('newNamaBarang').value = '';
        document.getElementById('newJenis').value = '';
        document.getElementById('newEdisi').value = '';
        document.getElementById('newStok').value = '';
    });
}

// Initialize all features based on the current page
window.addEventListener('DOMContentLoaded', () => {
    setupModals();
    setupLogin();
    setupTracking();
    setupStock();
});
