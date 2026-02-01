let monthlyFee = 350;
console.log("Monthly Fee = 350 EGP ");
let monthNo = +prompt("Enter Number Of Months : ");
console.log("You Toke " + monthNo + "  MONTH  " + "  " + "GOOD LUCK");
let totalPrice = monthNo * monthlyFee;

if (monthNo >= 6 && monthNo < 12) {
  let discount = (10 / 100) * totalPrice;
  totalPrice = totalPrice - discount;
  console.log("You Will Take (10%) Discount" + " - " + discount);
} else if (monthNo >= 12) {
  let discount = (15 / 100) * totalPrice;
  totalPrice = totalPrice - discount;
  console.log("You Will Take (15%) Discount" + " - " + discount);
}
let addTrainer = confirm("Personal Trainer : +200 EGP");
if (addTrainer == true) {
  totalPrice = totalPrice + 200;
  console.log("Trainer +200");
}
let vat = 0.14 * totalPrice;
totalPrice = totalPrice + vat;
console.log("Total Fee After (14% VAT) Is" + " : " + totalPrice);
