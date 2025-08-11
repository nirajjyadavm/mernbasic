//conditional statments

let mode = "pink";
if(mode=="dark"){
  console.log("black");
}

else if(mode=="black"){
  console.log("green");
}

else if(mode=="red"){
  console.log("it is rato");
}

else{
  console.log("blue");
}

let marks = 10;
if(marks>=80 && marks<=100){
  console.log("A");
}
else if(marks>=70 && marks<=89){
  console.log("B");
}

else if(marks>=60 && marks<=69){
  console.log("C");
}

else if(marks>=50 && marks<=59){
  console.log("D")
}

else if (marks>=0 && marks<=49){
  console.log("F");
}

else{
  console.log("G")
}


let consumedUnits = 350;
let billAmount = 0;

if (consumedUnits <= 20) {
    billAmount = 80; // Lump sum amount for up to 20 units
} else if (consumedUnits <= 40) {
    billAmount = 80 + (consumedUnits - 20) * 5;
} else if (consumedUnits <= 70) {
    billAmount = 80 + (20 * 5) + (consumedUnits - 40) * 7.5;
} else if (consumedUnits <= 120) {
    billAmount = 80 + (20 * 5) + (30 * 7.5) + (consumedUnits - 70) * 12;
} else if (consumedUnits <= 220) {
    billAmount = 80 + (20 * 5) + (30 * 7.5) + (50 * 12) + (consumedUnits - 120) * 15;
} else if (consumedUnits <= 420) {
    billAmount = 80 + (20 * 5) + (30 * 7.5) + (50 * 12) + (100 * 15) + (consumedUnits - 220) * 20;
} else {
    billAmount = 80 + (20 * 5) + (30 * 7.5) + (50 * 12) + (100 * 15) + (200 * 20) + (consumedUnits - 420) * 25;
}

console.log("Total Bill Amount: Rs." + billAmount);
