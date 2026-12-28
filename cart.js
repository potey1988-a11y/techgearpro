// cart.js - TECH GEAR PRO Central Engine + Rising Fire Embers Effect
document.addEventListener("DOMContentLoaded", () => {
    // 1. สร้างเอฟเฟกต์สะเก็ดไฟลอยขึ้นจากด้านล่าง (Rising Fire Embers) ทุกหน้า
    if (!document.getElementById("ember-container")) {
        const emberContainer = document.createElement("div");
        emberContainer.id = "ember-container";
        document.body.prepend(emberContainer);

        const emberCount = 35; // จำนวนลูกไฟที่ลอยพร้อมกัน
        for (let i = 0; i < emberCount; i++) {
            const ember = document.createElement("div");
            ember.className = "ember";
            
            const size = Math.random() * 6 + 3; // ขนาด 3px - 9px
            const left = Math.random() * 100; // ตำแหน่งแนวนอน 0% - 100%
            const duration = Math.random() * 6 + 4; // ความเร็วในการลอย 4s - 10s
            const delay = Math.random() * 5; // จังหวะปล่อยตัวไม่พร้อมกัน

            ember.style.width = `${size}px`;
            ember.style.height = `${size}px`;
            ember.style.left = `${left}vw`;
            ember.style.animationDuration = `${duration}s`;
            ember.style.animationDelay = `${delay}s`;

            emberContainer.appendChild(ember);
        }
    }

    // 2. สร้างแถบเมนูมาตรฐาน 36 หน้า
    const headerEl = document.querySelector("header");
    if (headerEl) {
        headerEl.innerHTML = `
            <div class="nav-container">
                <a href="index.html" class="logo">TECH GEAR <span>PRO</span></a>
                <ul class="nav-links">
                    <li><a href="index.html">หน้าแรก</a></li>
                    <li class="dropdown">
                        <a href="#">หมวดสินค้า ▾</a>
                        <ul class="dropdown-menu">
                            <li><a href="cpu-category.html">หมวดหมู่ซีพียูหลัก</a></li>
                            <li><a href="cpu-amd.html">ซีพียู AMD Ryzen</a></li>
                            <li><a href="cpu-intel.html">ซีพียู Intel Core</a></li>
                            <li><a href="mainboard.html">เมนบอร์ด (Mainboard)</a></li>
                            <li><a href="gpu.html">การ์ดจอ (GPU)</a></li>
                            <li><a href="desktop-ram.html">แรมพีซี (Desktop RAM)</a></li>
                            <li><a href="laptop-ram.html">แรมโน้ตบุ๊ก (Laptop RAM)</a></li>
                            <li><a href="ssd.html">เอสเอสดี (SSD M.2)</a></li>
                            <li><a href="hdd.html">ฮาร์ดดิสก์ (HDD)</a></li>
                            <li><a href="psu.html">พาวเวอร์ซัพพลาย (PSU)</a></li>
                            <li><a href="case.html">เคสคอมพิวเตอร์</a></li>
                            <li><a href="cooling.html">ชุดระบายความร้อน</a></li>
                            <li><a href="monitor.html">จอมอนิเตอร์</a></li>
                            <li><a href="notebook-category.html">หมวดหมู่โน้ตบุ๊ก</a></li>
                            <li><a href="gaming-laptop.html">โน้ตบุ๊กเกมมิ่ง</a></li>
                            <li><a href="study-laptop.html">โน้ตบุ๊กทำงานและเรียน</a></li>
                            <li><a href="gaming-gear.html">เกมมิ่งเกียร์</a></li>
                            <li><a href="keyboard.html">คีย์บอร์ดเกมมิ่ง</a></li>
                            <li><a href="mouse.html">เมาส์ & แผ่นรอง</a></li>
                            <li><a href="audio.html">หูฟัง & ไมโครโฟน</a></li>
                        </ul>
                    </li>
                    <li class="dropdown">
                        <a href="#">จัดสเปก & บริการ ▾</a>
                        <ul class="dropdown-menu">
                            <li><a href="pc-builder.html">ระบบจัดสเปกออนไลน์</a></li>
                            <li><a href="pc-guide.html">คู่มือจัดเซ็ตคุ้มราคา</a></li>
                            <li><a href="psu-calc.html">โปรแกรมคำนวณกำลังไฟ</a></li>
                            <li><a href="assembly-service.html">บริการประกอบ & จัดส่ง</a></li>
                            <li><a href="repair-service.html">บริการซ่อมบำรุง & อัปเกรด</a></li>
                            <li><a href="order-status.html">ตรวจสอบสถานะคำสั่งซื้อ</a></li>
                            <li><a href="maintenance.html">คู่มือดูแลรักษาคอมฯ</a></li>
                            <li><a href="benchmark.html">บทความรีวิวฮาร์ดแวร์</a></li>
                        </ul>
                    </li>
                    <li><a href="promotions.html">โปรโมชั่น</a></li>
                    <li><a href="best-sellers.html">สินค้าขายดี</a></li>
                    <li><a href="new-arrivals.html">สินค้าใหม่</a></li>
                    <li><a href="faq.html">คำถามที่พบบ่อย</a></li>
                    <li class="dropdown">
                        <a href="#">เกี่ยวกับร้าน ▾</a>
                        <ul class="dropdown-menu">
                            <li><a href="about.html">เกี่ยวกับเรา</a></li>
                            <li><a href="warranty.html">เงื่อนไขการรับประกัน</a></li>
                            <li><a href="contact.html">ติดต่อเรา / แผนที่ร้าน</a></li>
                        </ul>
                    </li>
                    <li><a href="cart.html" class="cart-toggle-btn">🛒 ตะกร้า <span class="cart-badge" id="cartCount">0</span></a></li>
                </ul>
            </div>
        `;
    }

    // 3. อัปเดตตัวเลขตะกร้าสินค้า
    window.updateCartBadge = function () {
        const currentCart = JSON.parse(localStorage.getItem("techGearCart")) || [];
        const totalItems = currentCart.reduce((sum, item) => sum + item.qty, 0);
        const badge = document.getElementById("cartCount");
        if (badge) badge.textContent = totalItems;
    };
    updateCartBadge();

    // 4. เมื่อกดปุ่มสั่งซื้อบนการ์ดสินค้า -> วาร์ปไปหน้ารายละเอียดสินค้า
    const cardButtons = document.querySelectorAll(".card .btn");
    cardButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const card = btn.closest(".card");
            const titleEl = card.querySelector("h3");
            const descEl = card.querySelector("p");
            const priceEl = card.querySelector(".price");
            const imgEl = card.querySelector(".img-placeholder img");
            const placeholderEl = card.querySelector(".img-placeholder");

            const name = titleEl ? titleEl.textContent.trim() : "อุปกรณ์คอมพิวเตอร์";
            const desc = descEl ? descEl.textContent.trim() : "สินค้าคุณภาพมาตรฐานรับประกันศูนย์ไทย";
            
            let price = 0;
            if (priceEl) {
                const match = priceEl.textContent.replace(/,/g, "").match(/\d+/);
                if (match) price = parseInt(match[0]);
            }

            const imgSrc = imgEl ? imgEl.getAttribute("src") : "";
            const placeholderText = placeholderEl ? placeholderEl.textContent.trim() : "";

            localStorage.setItem("selectedProduct", JSON.stringify({ name, desc, price, imgSrc, placeholderText }));
            window.location.href = "product-detail.html";
        });
    });
});
