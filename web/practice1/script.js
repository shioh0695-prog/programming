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