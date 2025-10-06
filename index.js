// let arr = ["abid", "nazim", "ubaid", "junaid", "tabish"];

// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// };



// let arr = ["abid", "nazim", "ubaid", "junaid", "tabish"];

// for (let i of arr) {
//   console.log(i.toUpperCase());
// };

// let marks = [85, 97, 44, 37, 76, 60];

// let sum = 0;

// for (let val of marks) {
//   sum += val;
// };

// let avg = sum / marks.length;

// console.log(`The average marks of students are : ${avg}`);


// let items = [250, 645, 300, 900, 50];

// let i = 0;

// for (let val of items) {
//   let offer = val / 10;
//   items[i] -= offer;
//   console.log(`value after offer = ${items[i]}`);
//   i++;
// };



// let items = [250, 645, 300, 900, 50];

// for (let i = 0; i < items.length; i++) {
//   let offer = items[i] / 10;
//   items[i] -= offer;
// };

// console.log(`value after offer = ${items}`);

let companies = ["bloomberg", "microsoft", "uber", "google", "ibm", "netflex"];

companies.shift();

companies.splice(1, 1, "ola");

companies.push("amazon");
console.log(companies);