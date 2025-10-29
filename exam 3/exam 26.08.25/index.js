// ? 17
// let arr = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15];
// let n = +prompt("0 dan 9 gacha son kiriting: ");
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//   if (n !== 0 && arr[i] % n === 0) {
//     result.push(arr[i]);
//   }
// }
// console.log("Bo'linadigan sonlar:", result);
// ? 10
// let array = [3, 10, 7, 22, 15, 8, 2]; 
// let  zero = null; 
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] % 2 === 0) { 
//     if (zero === null || arr[i] > zero) {
//       zero = arr[i]; 
//     }
//   }
// }
// console.log("Eng katta juft son:", zero);
// ? 11
// let array = [3, 10, 7, 22, 15, 8, 2]; 
// let  zero = null; 
// for (let i = 0; i < array.length; i++) {
//   if (arr[i] % 2 !== 0) { 
//     if (zero === null || arr[i] > zero) {
//       zero = arr[i]; 
//     }
//   }
// }
// console.log("Eng katta juft son:", zero);
// ? 18
// let arra = ["salom", "hello", "kitob", "dunyo"];
// let harf = prompt("Biror harf kiriting:");
// let natija = [];
// for (let i = 0; i < arra.length; i++) {
//     if (arra[i].includes(harf)) {
//         natija.push(arra[i]);
//     }
// }
// if (natija.length > 0) {
//     console.log(`"${harf}" harfi quyidagi so'zlarda bor:`, natija);
// } else {
//     console.log(`"${harf}" harfi hech qaysi so'zda yo'q`);
// }
// ? 7
// let arra = ["salom", "hello", "kitob", "dunyo"];
// let natija = [];
// for (let i = 0; i < arra.length; i++) {
//     let soz = arra[i]
//     if (siz[0]===soz[0].toUpperCase()) {
//         natija.push(soz);
//     }
// }
// console.log("Bosh harfi katta so'zlar:", natija);
// ? 9
// let arr = ["salom", "hello"];
// let firstType = typeof arr[0];
// let sameType = true;
// for (let i = 1; i < arr.length; i++) {
//   if (typeof arr[i] !== firstType) {
//     sameType = false;
//     break;
//   }
// }
// console.log(sameType);
// ? 12 musbat va 3 ga bulinadigan
// let arr = [12, -3, -8, 5, -7, 10, -15, 4, -21];
// let natija = [];
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 0 && arr[i] % 3 == 0) {
//         natija.push(arr[i]);
//     }
// }
// console.log("Mmusbat va 3 ga bulinadigan:", natija);
// ? 13 manfiy va ikkiga bulinmaydigan
// let arr = [12, -3, -8, 5, -7, 10, -15, 4, -21];
// let natija = [];
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < 0 && arr[i] % 2 !== 0) {
//         natija.push(arr[i]);
//     }
// }
// console.log("Manfiy va 2 ga bo‘linmaydigan sonlar:", natija);
// ? 22 juft sonlar
// let arr = [12, -3, -8, 5, -7, 10, -15, 4, -21];
// let natija = [];
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 == 0) {
//         natija.push(arr[i]);
//     }
// }
// console.log("Juft sonlar", natija);
// ? 23
// let arr = [12, -3, -8, 5, -7, 10, -15, 4, -21];
// let engKatta = Math.max(...arr);  
// let engKichik = Math.min(...arr); 
// console.log("ENG KATTA:", engKatta);
// console.log("ENG KICHIK:", engKichik);
// ? 15
// let arr = [12, 25, 30, 47, 59, 63, 70, 84, 91];
// let raqam = +prompt("0 dan 9 gacha raqam kiriting:");
// let natija = [];
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 10 === raqam) {
//         natija.push(arr[i]);
//     }
// }
// console.log(`${raqam} raqami bilan tugaydigan sonlar:`, natija);
// ? 24
// ? 5
// let a = "blah-blue"
// let b = "blah-blah"
// console.log(a===b);

// ! 2tasi bajarilmadi 24 va 5
