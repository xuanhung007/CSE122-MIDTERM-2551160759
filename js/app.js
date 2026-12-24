// Bài thi CSE122: viết JavaScript tại đây.
let products = [
    {
        id: 1,
        name: "Gói Gym Cơ bản",
        price: 699000,
        image: "assets/images/item-01.jpg"
    },
    {
        id: 2,
        name: "Gói Yoga Thư giãn",
        price: 799000,
        image: "assets/images/item-02.jpg"
    },
    {
        id: 3,
        name: "Gói PT Cá nhân",
        price: 1990000,
        image: "assets/images/item-03.jpg"
    }
];

let cart = [];

function addToCart(id) {
    let item = cart.find(function(p) {
        return p.id === id;
    });

    if (item) {
        item.quantity++;
    } else {
        let product = products.find(function(p) {
            return p.id === id;
        });

        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();
}
let checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let msgEl = document.getElementById("formMessage") || document.getElementById("fromMessage");
        let fullName = document.getElementById("fullName").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();

        if (cart.length === 0) {
            msgEl.textContent = "Vui lòng chọn ít nhất 1 gói tập!";
            msgEl.className = "mt-2 mb-0 small text-danger fw-bold";
            return;
        }

        if (fullName === "") {
            msgEl.textContent = "Vui lòng nhập họ và tên!";
            msgEl.className = "mt-2 mb-0 small text-danger fw-bold";
            return;
        }

        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            msgEl.textContent = "Email không hợp lệ!";
            msgEl.className = "mt-2 mb-0 small text-danger fw-bold";
            return;
        }

        let phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            msgEl.textContent = "Số điện thoại phải gồm đúng 10 chữ số!";
            msgEl.className = "mt-2 mb-0 small text-danger fw-bold";
            return;
        }

        msgEl.textContent = "Đăng ký thành công! Cảm ơn " + fullName + ".";
        msgEl.className = "mt-2 mb-0 small text-success fw-bold";
        clearCart();
        this.reset();
    });
}