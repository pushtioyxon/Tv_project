let a = 111;
let birlar = a % 10;
let unlar = ((a % 100) - birlar) / 10;
let yuzlar = (a - (a % 100)) / 100;

console.log(yuzlar);
console.log(unlar);
console.log(birlar);
console.log(birlar + unlar + yuzlar);

// 2
let c = 12333
let unminglar = (c - (c % 10000)) / 10000;
console.log(unminglar);
// 3
let d = 10
let b = 20
console.log(20-10);
// 4
let f = 29
let s = 20
console.log(29-20);
// 5
console.log(20/10);

// prompt bir necha marta ochsa buladi xuddi inputga uxshab ketadi
// let firsttName =prompt('fullname')
// let lasttName = prompt('name')
// usul1
// console.log("Hello" + firsttName +" " +lasttName);
// console.log(`Hello ${firsttName} ${lasttName}`);

// prompt ichida doim string yozish kk
// `` bu tilda
// 6

// let firstName =prompt('fullname')
// let lastName = prompt('name')
// console.log(`Hello ${firstName} ${lastName}!`);
// 7

let ism = prompt('Sevara')
let lastname  = prompt( 'Muxiddinova')
let age = prompt('2005')
let hw = prompt('Bukhara')
let study = prompt('Shift Academy')+
console.log(`Assalomu aleykum My name is ${ism} I am from ${hw} I am studying at ${study} I was born in ${age} Additionaly, my lastname is ${ lastname}`);
