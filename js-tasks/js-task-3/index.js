let units = prompt("Enter Electricity Used Units :");
let serviceFee = confirm("Do You Want To Pay Service Fee");

let cost = 0;

if (units <= 100) {
  cost = units * 0.75;
} else {
  cost = 100 * 0.75 + (units - 100) * 1.2;
}

if (serviceFee === true) {
  cost = cost + 5;
}

console.log("Electricity bill : " + cost);

let vat = 0.14 * cost;
cost = cost + vat;
console.log("Electricity Bill After (14% VAT) : " + cost + " EGP");
