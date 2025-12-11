// receipt.js
document.addEventListener("DOMContentLoaded", () => {
    const receiptModal = document.getElementById('receiptModal');
    const receiptTable = document.getElementById('receiptTable');
    const receiptCashier = document.getElementById('receiptCashier');
    const receiptItems = document.getElementById('receiptItems');
    const receiptSubtotal = document.getElementById('receiptSubtotal');
    const receiptTax = document.getElementById('receiptTax');
    const receiptTotal = document.getElementById('receiptTotal');
    const printBtn = document.getElementById('printBtn');
    const closeBtn = document.getElementById('closeBtn');

    // Helper to format Rupiah currency
    function formatRp(amount) {
        return "Rp " + amount.toLocaleString("id-ID");
    }

    // Assume your order data object is accessible globally as `order`
    function getOrderData() {
        return window.order || { items: {}, taxAmount: 0 };
    }

    // Read table number and cashier name from page
    function getTableNumber() {
        const el = document.getElementById("table-number");
        return el ? el.textContent.replace(/^No\. Meja:\s*/, '') : "-";
    }

    function getCashierName() {
        const el = document.getElementById("cashier-name");
        return el ? el.textContent.replace(/^Kasir\s*:/, '').trim() : "-";
    }

    // Populate receipt modal with order data
    function populateReceipt() {
        const orderData = getOrderData();
        receiptTable.textContent = getTableNumber();
        receiptCashier.textContent = getCashierName();

        receiptItems.innerHTML = "";
        let subtotal = 0;

        for (const [key, item] of Object.entries(orderData.items)) {
            const row = document.createElement('tr');

            const tdName = document.createElement('td');
            tdName.textContent = item.name + (item.note ? ` (${item.note})` : "");
            tdName.style.whiteSpace = "nowrap";
            row.appendChild(tdName);

            const tdQty = document.createElement('td');
            tdQty.className = "qty";
            tdQty.textContent = item.quantity;
            row.appendChild(tdQty);

            const tdPrice = document.createElement('td');
            tdPrice.className = "price";
            tdPrice.textContent = formatRp(item.price);
            row.appendChild(tdPrice);

            const tdTotal = document.createElement('td');
            tdTotal.className = "total";
            const itemTotal = item.price * item.quantity;
            tdTotal.textContent = formatRp(itemTotal);
            row.appendChild(tdTotal);

            receiptItems.appendChild(row);

            subtotal += itemTotal;
        }

        receiptSubtotal.textContent = formatRp(subtotal);
        receiptTax.textContent = formatRp(orderData.taxAmount);
        receiptTotal.textContent = formatRp(subtotal + orderData.taxAmount);
    }

    // Show receipt modal
    function showReceiptModal() {
        populateReceipt();
        receiptModal.classList.remove('hidden');
        receiptModal.focus();
    }

    // Hide receipt modal
    function hideReceiptModal() {
        receiptModal.classList.add('hidden');
    }

    // Print receipt
    printBtn.addEventListener("click", () => {
        window.print();
    });

    // Close receipt modal
    closeBtn.addEventListener("click", () => {
        hideReceiptModal();
    });

    // Close modal on ESC key
    receiptModal.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            hideReceiptModal();
        }
    });

    // Hook into your existing payOrderBtn button click
    const payOrderBtn = document.getElementById('payOrderBtn');
    payOrderBtn.addEventListener("click", () => {
        const orderData = getOrderData();
        if (!orderData || Object.keys(orderData.items).length === 0) {
            Swal.fire({
                icon: 'info',
                title: 'Info',
                text: 'Order kosong, silakan tambahkan produk terlebih dahulu.',
                timer: 1500,
                showConfirmButton: false,
                position: 'top-end',
                toast: true
            });
            return;
        }
        Swal.fire({
            icon: 'success',
            title: 'Pembayaran',
            text: 'Proses pembayaran berhasil.',
            timer: 1500,
            showConfirmButton: false,
            position: 'top-end',
            toast: true
        }).then(() => {
            showReceiptModal();
        });
    });
});


function updateWaktu() {
    const now = new Date();
    const waktu = now.toLocaleTimeString('id-ID', { hour12: false });
    document.getElementById('datetime').textContent = waktu;
    }

    function updateTanggal() {
    const now = new Date();
    const tanggal = now.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
    document.getElementById('tanggalWaktu').textContent = tanggal;
    }

    // Panggil keduanya saat modal muncul
    function updateTanggalDanWaktu() {
    updateWaktu();
    updateTanggal();
}

// Contoh: panggil saat modal dibuka
updateTanggalDanWaktu();

// Kalau ingin waktu berjalan terus tiap detik
setInterval(updateWaktu, 1000);