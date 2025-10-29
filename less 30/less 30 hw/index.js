// ? 1

// let a=+prompt()
// if (a>0 )
//  {   a++;
//     console.log(a);
//  }
// ? 2
// let a
// if(a>0){
//     a++;
//     console.log(a);

// }
// else{
//     console.log(a-2);
// }
// ? 3
// let a;
// if (a > 0) {
//   a++;
//   console.log(a);
// } else if (a < 0) {
//   console.log(a - 2);
// }
// else if (a == 0) {
//   console.log((a = 10));
// }
// ? 4
// let a = -12;
// let b = -13;
// let c = 16;
// let musbat = 0
// if(a>0){musbat++}
// if(b>0){musbat++}
// if(c>0){musbat++}
// if (
//   (a > 0 && b < 0 && c < 0) ||
//   (a < 0 && b > 0 && c < 0) ||
//   (a < 0 && b < 0 && c > 0)
// ) {
//   console.log("1 ta");
// } else if (
//   (a > 0 && b > 0 && c < 0) ||
//   (a < 0 && b > 0 && c > 0) ||
//   (a > 0 && b < 0 && c > 0)
// ) {
//   console.log("2 ta");
// } else if (a > 0 && b > 0 && c > 0) {
//   console.log("3 ta");
// }
// else{console.log("0ta musbat");
//
// ? 5
// let a = -12;
// let b = -13;
// let c = 16;
// let musbat = 0;
// if (a > 0) {
//   musbat++;
// }
// if (b > 0) {
//   musbat++;
// }
// if (c > 0) {
//   musbat++;
// }
// if (
//   (a > 0 && b < 0 && c < 0) ||
//   (a < 0 && b > 0 && c < 0) ||
//   (a < 0 && b < 0 && c > 0)
// ) {
//   console.log("1 ta musbat 2 ta manfiy");
// } else if (
//   (a > 0 && b > 0 && c < 0) ||
//   (a < 0 && b > 0 && c > 0) ||
//   (a > 0 && b < 0 && c > 0)
// ) {
//   console.log("2 ta musbat 1 ta manfiy");
// } else if (a > 0 && b > 0 && c > 0) {
//   console.log("3 ta musbat 0 ta manfiy");
// }
// else {console.log("3 ta manfiy 0 musbat");
// }

// ? 6
// let a = 12;
// let b = 14;
// if (a > b) {
//   console.log("eng kattasi a");
// }
// else if (a < b) {
//   console.log("eng kattasi b");
// }
// ? 7
// let a = 12;
// let b = 14;
// if (a < b) {
//   console.log("kichigi 1");
// }
// else if (a > b) {
//   console.log("kichigi 2");
// }
// ? 8
// let a = 12;
// let b = 14;
// if (a > b ) {
//   console.log(" kattasi a");
// }
// else if( b > a)
//     {
//   console.log(" kattasi b");
// }
//  if (a < b ) {
//   console.log("kichigi a");
// }
//  else if ( a > b) {
//   console.log("kichigi b ");
// }
// ? 9
// let a;
// let b;
// if(a<b)
// { console.log(a, b);
// }
// ? 10
// let a =19;
// let b =19;
// if(a!==b)
// {
//     console.log(a+b);

// }
// else if(a==b){
//     console.log( a = 0);

// }
// ? 11
// let a = 19;
// let b = 29;
// if (a !== b) {
//   let big = 0;
//   if (a > b) {
//     big = a;
//   }
//   if (b > a) {
//     big = b;
//   }
//   a = big;
//   b = big;
//   console.log("B", b, " A", a);
// } else {
//   console.log(a == 0, b == 0);
// }
// ? 12
// let a = 6;
// let b = 65;
// let c = 10;
// if (a < b && a < c) {
//   console.log("eng kichigi a");
// }else if (b < a && b < c) {
//   console.log("eng kichigi b");
// }else{
//   console.log("eng kichigi c");
// }

// ? 13 $
// let a = 20;
// let b = 10;
// let c = 15;
// // a>b && b>c ||c>a && b>a
// if ((a<b && a > c) || (a>b && a < c)) {
//   console.log("urtacha a");
// } else if ((b > a && b < c ) || (b < a && b > c)) {
//   console.log("urtacha b");
// } else if ((c > a &&  c < b) || (c < a && c > b)) {
//   console.log("urtacha c");
// }

// ? 14
// let a = 5;
// let b = 1;
// let c = -10;
// if (a < b && a < c) {
//   console.log("eng kichigi a");
// } else if (b < a && b < c ) {
//   console.log("eng kichigi b");
// }
// else if (c < a && c < b) {
//   console.log("eng kichigi c");
// }
// if (a > b && a > c) {
//   console.log("kattasi a");
// } else if (b > a && b > c ) {
//   console.log("kattasi b");
// }
// else if (c > a && c > b) {
//   console.log("kattasi c");
// }
// ? 15
// let a = 1;
// let b = 2;
// let c = 3;
// //* (a+b)>(b+c)/(a+c)
// if (a + b > b + c && a + b > a + c) {
//   console.log(`A ${a}\n B${b}`);
// } else if (b + c > a + c && b + c > a + b) {
//   console.log((`B ${b} \nC ${c}`));
// } else {
//   console.log(`A ${a} \n C${c}`);
// }
// ? 16
// let a = 1;
// let b = 0;
// let c = 3;
// if (a < b && b < c ) {
//   console.log(a * 2, b * 2, c * 2);
// }
// else  {
//   console.log(a * -1, b * -1, c * -1);
// }
// ? 17
// let a = 9;
// let b = 5;
// let c = 2;
// if ((a < b && b < c) || (a > b && b > c)) {
//   console.log(a * 2, b * 2, c * 2);
// } else {
//   console.log(a * -1, b * -1, c * -1);
// }
// ? 18 $$
// let a = 9;
// let b = 5;
// let c = 9;
// if (a == b && b !== c && a !== c) {
//   console.log(`3 ${c}`);
// } else if (b == c && c !== a && b !== a) {
//   console.log(`1 ${a}`);
// } else {
//   console.log(`2 ${b}`);
// }
// ? 19
// let a = 9;
// let b = 9;
// let c = 9;
// let d = 1;
// if (b == c && c == d && d == b && a !== c && a !== b && a !== d) {
//   console.log(`1B ${a}`);
// } else if (a == c && c == a && d == a && b !== a && b !== c && b !== d) {
//   console.log(`2 B ${b}`);
// } else if (a == b && b == d && d == a && c !== a && c !== b && c !== d) {
//     console.log(`3 C ${c}`);

// } else {
//   console.log(`4 D ${d}`);
// }
// ? 20
// let a = 5;
// let b = 10 ;
// let c = 9;
// let disBA = Math.abs(b - a); // >>> 3
// let disCA = Math.abs(c - a); // >>> 1

// if (Math.abs(disBA<disCA) ) {
//   console.log("eng yaqini b ");
// } else if (disBA>disCA) {
//   console.log("eng yaqini c ");
// } else {
//   console.log("both of them near");
// }
// ? 21
// let x=0;
// let y=3;
//  if (y == 0 && x == 0) {
//   console.log(0);}
// else if (x == 0 && y !== 0) {
//   console.log(1);
// } else if (y == 0 && x !== 0) {
//   console.log(2);
// } else {
//   console.log(3);
// }
// ? 22
// let x = -3;
// let y = 4;
// if (x > 0 && y > 0) {
//   console.log("1-chorak");
// } else if (x < 0 && y > 0) {
//   console.log("2-chorak");
// } else if (x < 0 && y < 0) {
//   console.log("3-chorak");
// } else {
//   console.log("4-chorak");
// }
// ? 23 $$
// let a
// let b
//  if(){

//  }
// ? 28 $$
// let a;
// if (a % 4 == 0) {
//   if (a % 100 == 0) {
//     if (a % 400 == 0) {
//       console.log("kabisa yili - 366");
//     } else {
//       console.log("kabisa bulmagan yil - 365");
//     }
//   } else {
//     console.log("kabisa yili");
//   }
// } else {
//   console.log("kabisa bo'lmagan yil");
// }
// ? 29
// let a;
// if (a > 0 && a % 2 == 1) {
//   console.log("musbat toq son");
// } else if (a < 0 && a % 2 == 0) {
//   console.log("manfiy juft son");
// } else if ((a = 0)) {
//   console.log("son nolga teng");
// }
// ? 30
// let a = 125;
// if (a > 0 && a <= 99 && a % 2 == 0) {
//   console.log("ikki xonali juft son");
// } else if (a > 0 && a <= 999 && a % 2 == 1) {
//   console.log("uch xonali toq son");
// }

//   if( 100>n && 110<n ||
//       200>n && 210<n||
//       100<n && 89>n||
//       200<n&& 189>n
//     ){return true}
//  else{return false}