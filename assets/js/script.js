// order.js
(() => {
    // Product data by category
    const makanan = [
        { name: "Soto Ayam", price: 15000, img: "https://storage.googleapis.com/a1aa/image/e6bf0e0f-54e7-4665-b3cf-458696e0c171.jpg", bestSeller: true },
        { name: "Sate Ayam", price: 12000, img: "https://storage.googleapis.com/a1aa/image/94b2696e-a365-4896-62ab-1af939df3728.jpg" },
        { name: "Nasi Kuning", price: 10000, img: "https://storage.googleapis.com/a1aa/image/7cba6ff4-b3fa-4265-adce-5212c7bedaa0.jpg" },
        { name: "Sop Iga", price: 20000, img: "https://storage.googleapis.com/a1aa/image/36ac310a-27cb-432f-bade-5f174628b491.jpg" },
        { name: "Rendang", price: 25000, img: "https://storage.googleapis.com/a1aa/image/cf44eb13-58f8-418b-292f-5bd9acd82c5a.jpg" },
        { name: "Tempe Penyet", price: 10000, img: "https://storage.googleapis.com/a1aa/image/4fefce06-6344-4025-8089-07c67770d376.jpg" },
        { name: "Udang Asam", price: 22000, img: "https://storage.googleapis.com/a1aa/image/a3505542-e8eb-42b1-5719-95db1b32f5e4.jpg" },
        { name: "Nasi Goreng", price: 12000, img: "image/nasigoreng.webp" },
        { name: "Bakso", price: 10000, img: "image/bakso.avif" },
        { name: "Spaghetti Bolognese", price: 8000, img: "image/spageti.jpg" }
    ];
    const snack = [
        { name: "Fried French", price: 20000, img: "image/fried.jpg", bestSeller: true },
        { name: "Croissant", price: 15000, img: "image/croissant.jpg" },
        { name: "Pisang Goreng", price: 18000, img: "image/pisang-goreng.jpg" }
    ];
    const coffee = [
        { name: "Cappucino", price: 8000, img: "image/cappucino.jpeg", bestSeller: true },
        { name: "Americano", price: 8000, img: "image/kopi.jpg" },
        { name: "Espresso", price: 8000, img: "image/Espresso.png" }
    ];
    const nonCoffee = [
        { name: "Matcha Latte", price: 10000, img: "image/matcha.webp", bestSeller: true },
        { name: "Coklat", price: 10000, img: "image/coklat.jpg" },
        { name: "Lemon Tea", price: 7000, img: "image/teh.jpg" }
    ];

    // Combine all for "semua"
    const semua = [...makanan, ...snack, ...coffee, ...nonCoffee];

    // Product data by category
    const productsByCategory = {
        semua,
        makanan,
        snack,
        coffee,
        "non coffee": nonCoffee
    };

    // Order data structure
    const order = {
        items: {},
        taxAmount: 0,
    };
    window.order = order;

    // Utility to format number to Rp currency string
    function formatRp(amount) {
        return "Rp " + amount.toLocaleString("id-ID");
    }

    // Update order summary UI
    function updateOrderUI() {
        const orderList = document.getElementById("orderList");
        const subtotalAmount = document.getElementById("subtotalAmount");
        const taxAmount = document.getElementById("taxAmount");
        const totalAmount = document.getElementById("totalAmount");

        // Clear current order list
        orderList.innerHTML = "";

        let subtotal = 0;
        for (const [key, data] of Object.entries(order.items)) {
            const itemTotal = data.price * data.quantity;
            subtotal += itemTotal;

            // Create order item row
            const itemRow = document.createElement("div");
            itemRow.className = "px-4 py-2 flex justify-between items-center border-b border-gray-300";

            const leftDiv = document.createElement("div");
            leftDiv.className = "flex items-center space-x-1";

            const nameSpan = document.createElement("span");
            nameSpan.textContent = data.name + (data.note ? ` (${data.note})` : "");

            const qtySpan = document.createElement("span");
            qtySpan.className = "text-red-600 font-semibold";
            qtySpan.textContent = `(${data.quantity})`;

            leftDiv.appendChild(nameSpan);
            leftDiv.appendChild(qtySpan);

            const priceSpan = document.createElement("span");
            priceSpan.className = "font-semibold";
            priceSpan.textContent = formatRp(itemTotal);

            itemRow.appendChild(leftDiv);
            itemRow.appendChild(priceSpan);

            orderList.appendChild(itemRow);
        }

        // Update summary
        subtotalAmount.textContent = formatRp(subtotal);
        order.taxAmount = Math.round(subtotal * 0.05); // Pajak 5%
        taxAmount.textContent = formatRp(order.taxAmount);

        const total = subtotal + order.taxAmount;
        totalAmount.textContent = formatRp(total);
    }

    // Add product to order or increment quantity with note
    function addToOrder(name, price, note = "") {
        // Use key with note to differentiate iced/hot variants
        const key = note ? `${name} (${note})` : name;
        if (order.items[key]) {
            order.items[key].quantity++;
        } else {
            order.items[key] = { name, price, quantity: 1, note };
        }
        updateOrderUI();
        Swal.fire({
            icon: 'success',
            title: 'Berhasil',
            text: `${name}${note ? ` (${note})` : ""} berhasil ditambahkan ke order.`,
            timer: 1500,
            showConfirmButton: false,
            position: 'top-end',
            toast: true
        });
    }

    // Clear order with confirmation
    function clearOrder() {
        Swal.fire({
            title: 'Apakah Anda yakin?',
            text: "Order akan dihapus!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#b80000',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Ya, hapus!',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                order.items = {};
                order.taxAmount = 0;
                updateOrderUI();
                Swal.fire({
                    icon: 'success',
                    title: 'Terhapus!',
                    text: 'Order berhasil dihapus.',
                    timer: 1500,
                    showConfirmButton: false,
                    position: 'top-end',
                    toast: true
                });
            }
        });
    }

    // Render products in grid with fade-up animation
    function renderProducts(category) {
        const productGrid = document.getElementById("productGrid");
        productGrid.innerHTML = "";
        const products = productsByCategory[category] || [];
        products.forEach((product, index) => {
            const div = document.createElement("div");
            div.className = "border border-gray-300 bg-white p-1.5 relative flex flex-col opacity-0 translate-y-2";
            div.setAttribute("data-name", product.name);
            div.setAttribute("data-price", product.price);

            // Add fade-up animation with delay
            setTimeout(() => {
                div.classList.add("fade-up");
                div.classList.remove("opacity-0", "translate-y-2");
            }, index * 50);

            const img = document.createElement("img");
            img.src = product.img;
            img.alt = `${product.name} product image`;
            img.className = "w-full h-24 object-cover";
            img.height = 100;
            img.width = 120;
            div.appendChild(img);

            if (product.bestSeller) {
                const label = document.createElement("div");
                label.className = "absolute top-1 right-1 bg-red-600 text-white text-[9px] font-bold uppercase px-1 rounded";
                label.textContent = "BEST SELLER";
                div.appendChild(label);
            }

            const nameP = document.createElement("p");
            nameP.className = "text-center mt-1";
            nameP.textContent = product.name;
            div.appendChild(nameP);

            const priceP = document.createElement("p");
            priceP.className = "text-center font-semibold text-gray-900";
            priceP.textContent = formatRp(product.price);
            div.appendChild(priceP);

            const buyBtn = document.createElement("button");
            buyBtn.className = "mt-auto w-full bg-[#b80000] text-white text-[10px] font-bold uppercase rounded py-1 px-2 mx-auto hover:bg-[#a10000] focus:outline-none buy-btn";
            buyBtn.type = "button";
            buyBtn.textContent = "Beli";
            buyBtn.addEventListener("click", () => {
                // Show iced/hot choice only for food/drink items (assuming minuman category)
                if (["Cappucino", "Coklat", "Espresso", "Americano", "Matcha Latte", "Lemon Tea"].includes(product.name)) {
                    Swal.fire({
                        title: 'Pilih jenis minuman',
                        input: 'radio',
                        inputOptions: {
                            iced: 'Iced',
                            hot: 'Hot'
                        },
                        inputValidator: (value) => {
                            if (!value) {
                                return 'Anda harus memilih iced atau hot!'
                            }
                        },
                        showCancelButton: true,
                        confirmButtonText: 'Tambah',
                        cancelButtonText: 'Batal',
                        inputValue: 'iced',
                        allowOutsideClick: false
                    }).then((result) => {
                        if (result.isConfirmed) {
                            addToOrder(product.name, product.price, result.value);
                        }
                    });
                } else {
                    // For non-food/drink items, add directly
                    addToOrder(product.name, product.price);
                }
            });
            div.appendChild(buyBtn);

            productGrid.appendChild(div);
        });
    }

    // Attach event listeners to category buttons
    document.querySelectorAll(".kategori-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            // Remove active styles from all
            document.querySelectorAll(".kategori-btn").forEach((b) => {
                b.classList.remove("bg-[#b80000]", "text-white");
                b.classList.add("text-[#222222]");
            });
            // Add active styles to clicked
            btn.classList.add("bg-[#b80000]", "text-white");
            btn.classList.remove("text-[#222222]");

            const category = btn.getAttribute("data-category");
            renderProducts(category);
        });
    });

    // Save order button (dummy)
    document.getElementById("saveOrderBtn").addEventListener("click", () => {
        if (Object.keys(order.items).length === 0) {
            Swal.fire({
                icon: 'info',
                title: 'Info',
                text: 'Order kosong, tidak ada yang disimpan.',
                timer: 1500,
                showConfirmButton: false,
                position: 'top-end',
                toast: true
            });
            return;
        }
        Swal.fire({
            icon: 'success',
            title: 'Sukses',
            text: 'Order berhasil disimpan.',
            timer: 1500,
            showConfirmButton: false,
            position: 'top-end',
            toast: true
        });
    });

    // Delete order button clears order with confirmation
    document.getElementById("deleteOrderBtn").addEventListener("click", () => {
        if (Object.keys(order.items).length === 0) {
            Swal.fire({
                icon: 'info',
                title: 'Info',
                text: 'Order sudah kosong.',
                timer: 1500,
                showConfirmButton: false,
                position: 'top-end',
                toast: true
            });
            return;
        }
        clearOrder();
    });

    // Pay order button (dummy)
    document.getElementById("payOrderBtn").addEventListener("click", () => {
        if (Object.keys(order.items).length === 0) {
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
        });
    });

    // Search filter
    const searchInput = document.getElementById("searchInput");
    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase();
        const productGrid = document.getElementById("productGrid");
        const products = productGrid.querySelectorAll("[data-name]");
        products.forEach((product) => {
            const name = product.getAttribute("data-name").toLowerCase();
            if (name.includes(query)) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }
        });
    });

    // View toggle (list/grid)
    const productGrid = document.getElementById("productGrid");
    document.getElementById("viewListBtn").addEventListener("click", () => {
        productGrid.classList.remove("grid", "grid-cols-3", "gap-3");
        productGrid.classList.add("flex", "flex-col", "space-y-3");
        // Adjust product cards for list view
        productGrid.querySelectorAll("div[data-name]").forEach((card) => {
            card.classList.remove("border", "border-gray-300", "p-1.5", "flex-col");
            card.classList.add("flex", "items-center", "space-x-3", "p-2");
            card.style.height = "auto";
            const img = card.querySelector("img");
            img.classList.remove("h-24", "object-cover");
            img.style.width = "80px";
            img.style.height = "80px";
            const texts = card.querySelectorAll("p");
            texts.forEach((p) => p.classList.remove("text-center", "mt-1"));
            const buyBtn = card.querySelector("button.buy-btn");
            buyBtn.classList.remove("mt-auto", "mx-auto");
        });
    });
    document.getElementById("viewGridBtn").addEventListener("click", () => {
        productGrid.classList.add("grid", "grid-cols-3", "gap-3");
        productGrid.classList.remove("flex", "flex-col", "space-y-3");
        // Adjust product cards for grid view
        productGrid.querySelectorAll("div[data-name]").forEach((card) => {
            card.classList.add("border", "border-gray-300", "p-1.5", "flex-col");
            card.classList.remove("flex", "items-center", "space-x-3", "p-2");
            card.style.height = "";
            const img = card.querySelector("img");
            img.classList.add("h-24", "object-cover");
            img.style.width = "";
            img.style.height = "";
            const texts = card.querySelectorAll("p");
            texts.forEach((p) => p.classList.add("text-center"));
            texts.forEach((p) => p.classList.remove("mt-1"));
            if (texts.length > 0) texts[0].classList.add("mt-1");
            const buyBtn = card.querySelector("button.buy-btn");
            buyBtn.classList.add("mt-auto", "mx-auto");
        });
    });

    // Menu toggle for mobile
    document.getElementById("menuToggle").addEventListener("click", () => {
        const sidebar = document.getElementById("sidebar");
        if (sidebar.style.display === "none" || sidebar.style.display === "") {
            sidebar.style.display = "flex";
        } else {
            sidebar.style.display = "none";
        }
    });

    // Initial render
    renderProducts("semua");
    updateOrderUI();
})();

document.getElementById("backToHomeBtn").addEventListener("click", function () {
Swal.fire({
    title: 'Kembali ke halaman utama?',
    text: "Perubahan belum tentu tersimpan.",
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#b80000',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Ya, kembali',
    cancelButtonText: 'Batal'
}).then((result) => {
    if (result.isConfirmed) {
    window.location.href = "index.html"; // arahkan ke halaman utama
    }
});
});

