let contacts = [];

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();
    const email = document.getElementById("contact-email").value.trim();

    if (name === "") {
        alert("Tên không được để trống!");
        return;
    }

    if (name.length < 2) {
        alert("Tên phải có ít nhất 2 ký tự!");
        return;
    }

    for (let char of name) {
        if (!isNaN(char) && char !== " ") {
            alert("Tên không được chứa số!");
            return;
        }
    }

    if (phone === "") {
        alert("Số điện thoại không được để trống!");
        return;
    }

    if (phone.startsWith("0")) {
        if (phone.length !== 10) {
            alert("SĐT phải đủ 10 số!");
            return;
        }
    } else if (phone.startsWith("+84")) {
        if (phone.length !== 12) {
            alert("SĐT quốc tế phải đủ!");
            return;
        }
    } else {
        alert("SĐT phải bắt đầu bằng 0 hoặc +84!");
        return;
    }

    for (let i = 0; i < phone.length; i++) {
        if (phone[i] !== "+" && isNaN(phone[i])) {
            alert("SĐT chỉ được chứa số!");
            return;
        }
    }

    if (email === "") {
        alert("Email không được để trống!");
        return;
    }

    if (!email.includes("@")) {
        alert("Email phải có @");
        return;
    }

    let parts = email.split("@");

    if (parts.length !== 2 || parts[0] === "" || parts[1] === "") {
        alert("Email không hợp lệ!");
        return;
    }

    if (!parts[1].includes(".")) {
        alert("Email phải có dấu chấm ở domain!");
        return;
    }

    let isExist = contacts.some(c => c.email === email);
    if (isExist) {
        alert("Email đã tồn tại!");
        return;
    }

    contacts.push({
        id: Date.now(),
        name,
        phone,
        email
    });

    alert("Thêm liên hệ thành công!");

    renderContacts();
    form.reset();
});

function renderContacts() {
    const tbody = document.getElementById("contact-tbody");
    tbody.innerHTML = "";

    contacts.forEach((contact, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${contact.name}</td>
            <td>${contact.phone}</td>
            <td>${contact.email}</td>
            <td>
                <button onclick="deleteContact(${contact.id})">Xóa</button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

function deleteContact(id) {
    contacts = contacts.filter(c => c.id !== id);
    renderContacts();
}