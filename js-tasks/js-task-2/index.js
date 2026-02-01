// let itemPrice = 0;
// let quantity = 0;

let enterPrice = +prompt("Enter Item Price : ");
let enterQuantity = +prompt("Enter Quantity : ");
let suptotal = enterPrice * enterQuantity;
console.log("Starting Price  : " + suptotal);

let couponPercentage = prompt("Add Coupon To Get % Discount :");
let Discount = suptotal * (couponPercentage / 100);
let suptotalAfterDiscount = suptotal - Discount;
console.log("Discount : " + "-" + Discount + "%");

if (suptotal >= 1000) {
  console.log("You Got Free Shipping : " + suptotalAfterDiscount);
} else {
  let Shipping = 60;
  console.log("Shipping : + " + Shipping);
  suptotalAfterDiscount = suptotalAfterDiscount + Shipping;
  console.log("Suptotal After Discount :" + suptotalAfterDiscount);
}
let vat = (14 / 100) * suptotalAfterDiscount;
suptotalAfterDiscount = suptotalAfterDiscount + vat;
console.log("Final Price After (14% VAT) Is : " + suptotalAfterDiscount);
