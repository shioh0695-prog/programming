const shopname = "cafe SHIOH";
let seats = 12;

console.log(shopname);
console.log("席数は" + seats + "席です");

seats = seats - 2;
console.log("予約が入って、残り" + seats + "席です");

if (seats > 0) {
    console.log("ご案内できます。残り" + seats +"席です");
} else {
    console.log("満席です。申し訳ありません");
}


const order = "注文金額";
const coffee = 500;
const latte = 550;

console.log(order);
console.log("合計は" + (coffee * 2 + latte * 1) + "円です")


const menu = ["ブレンドコーヒー", "チーズケーキ", "カフェラテ"];

for (let i=0; i < menu.length; i++) {
    console.log((i+1) + "番: " + menu[i]);
}

const cost = [500,450,550];
let sum = 0;

for (let i=0; i < cost.length; i++) {
    sum = sum + cost[i]
}
    console.log("全メニューの合計は" + sum + "円です");

function totalprice(price, count) {
    return price * count;
}

console .log("コーヒー2杯は" + totalprice(500,2) + "円です");
console.log("ラテ３杯は" + totalprice(550,3) + "円です");

function guideMessage(seats) {
    if (seats > 0) {
        return "ご案内できます";
    } else {
        return "満席です";
    }
}

console.log(guideMessage(10));
console.log(guideMessage(0));

const seatMessage = document.querySelector("#seat-message");
seatMessage.textContent = guideMessage(seats) + "（残り" + seats + "席）";


const reserveButton = document.querySelector("#reserve-button");

reserveButton.addEventListener("click", function() {
    if (seats > 0) {
        seats = seats - 1;
    }
    seatMessage.textContent = guideMessage(seats) + "（残り" + seats + "席）";
});

const menuButton = document.querySelector("#menu-button");
const navList = document.querySelector("#nav-list");

menuButton.addEventListener("click", function () {
    navList.classList.toggle("open");
});


const reserveForm = document.querySelector("#reserve-form");
const nameInput = document.querySelector("#name");
const formMessage = document.querySelector("#form-message");

reserveForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (nameInput.value === "") {
        formMessage.textContent = "お名前を入力してください";
    } else {
        formMessage.textContent = nameInput.value + "さん、予約を受け付けました";
    }
});


const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

fadeElements.forEach(function (element) {
    observer.observe(element);
});


const filterButtons = document.querySelectorAll(".filter-button");
const menuItems = document.querySelectorAll(".menu-item");

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        const filter = filterButtons[i].dataset.filter;
        for (let j = 0; j < menuItems.length; j++) {
            if (filter === "all" || menuItems[j].dataset.category === filter) {
                menuItems[j].style.display = "";
            } else {
            menuItems[j].style.display = "none";
            }
        }
    });
}
