// Bài 5
const inputBai5 = document.getElementById("bai5-input");
const resultBai5 = document.getElementById("bai5-result");

if (inputBai5 && resultBai5) {
  inputBai5.addEventListener("keydown", function (e) {
    resultBai5.textContent = e.key;
    console.log("Bài 5 - Phím nhấn: ", e.key);
  });
}

// Bài 6
const btnAddBai6 = document.getElementById("bai6-add-btn");
const btnRemoveBai6 = document.getElementById("bai6-remove-btn");
const listBai6 = document.getElementById("bai6-item-list");

if (btnAddBai6 && btnRemoveBai6 && listBai6) {
  btnAddBai6.addEventListener("click", function () {
    const newItem = document.createElement("li");

    newItem.textContent = "New Item";

    listBai6.appendChild(newItem);
  });

  btnRemoveBai6.addEventListener("click", function () {
    const lastItem = listBai6.lastElementChild;

    if (lastItem) {
      lastItem.remove();
    } else {
      alert("Danh sách đã rỗng, không còn gì để xóa!");
    }
  });
}

// Bài 7
const formBai7 = document.getElementById("bai7-form");
const inputUsernameBai7 = document.getElementById("bai7-username");
const inputEmailBai7 = document.getElementById("bai7-email");

if (formBai7) {
  formBai7.addEventListener("submit", function (e) {
    //Ngăn chặn load lại trang mặc định của trình duyệt
    e.preventDefault();

    const userData = {
      username: inputUsernameBai7.value,
      email: inputEmailBai7.value,
    };

    console.log("Dữ liệu đăng ký: ", userData);

    formBai7.reset();
  });
}

// Bài 8
const deleteBtnsBai8 = document.querySelectorAll(".bai8-delete-btn");

if (deleteBtnsBai8.length > 0) {
  deleteBtnsBai8.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      const currentButton = e.target;
      const parentLi = currentButton.parentElement;
      parentLi.remove();
    });
  });
}

// Bài 9
const parentBai9 = document.getElementById("bai9-parent");
const childBai9 = document.getElementById("bai9-child");

if (parentBai9 && childBai9) {
  parentBai9.addEventListener("click", function () {
    console.log("[Bài 9] SỰ KIỆN CHA: Bạn vừa click vào vùng nền Parent!");
  });

  childBai9.addEventListener("click", function (e) {
    e.stopPropagation();
    console.log("[Bài 9] SỰ KIỆN CON: Bạn vừa click vào nút Child!");
  });
}

// Bài 10
const btnBai10 = document.getElementById("bai10-btn");
const displayBai10 = document.getElementById("bai10-color-display");

const colors = ["red", "blue", "green", "yellow", "purple"];

if (btnBai10 && displayBai10) {
  btnBai10.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * colors.length);
    const selectedColor = colors[randomIndex];
    document.body.style.backgroundColor = selectedColor;
    displayBai10.textContent = selectedColor;
    displayBai10.style.color = selectedColor;
  });
}
