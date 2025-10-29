// 1
let l = 12;
console.log(100 / l);
// 2
let m = 20;
console.log(1000 / m);
// 3
let bayt = 2048;
console.log(bayt / 1024);
// 4
let a = 24;
let b = 12;
console.log(a / b);
// 5
let c = 25;
let d = 12;
console.log(c / d);
console.log(c % d);
// 6
let e = 32;
let f = e % 10;
// birlik
console.log(f);
let g = (e - f) / 10;
// unlik
console.log(g);
// 7
let h = 23;
let i = h % 10;
let j = (h - i) / 10;
console.log(i);
console.log(j);
console.log(i + j);
// 8
console.log(j, i);
// 9
let k = 458;
let n = k % 10;
let o = (k - (k % 100)) / 100;
console.log(o);
// 10 let unlar = ((a % 100) - birlar) / 10;
console.log(n);
let p = ((k % 100) - n) / 10;
console.log(p);
// 11
console.log(o + n + p);
// 12
console.log(n, p, o);
// 13
console.log(p, o, n);
// 14
console.log(n, o, p);
// 15
console.log(p, n, o);
// 16
console.log(n, o, p);
// 17
let q = 1234;
let nn = q % 1000;
let mm = q % 100;
let ss = (nn - mm) / 100;
console.log(ss);
// 18
let r = 2005;
console.log(r / 1000);
console.log(r % 1000);
console.log((r - (r % 1000)) / 1000);
// 19
let s = 1200;
let t = 60;
console.log(s / t);
// minut
// 20
let u = 7200;
let v = 3600;
console.log(u / t);
// soat
// 21

let x = 7200;
let y = 60;
// minut
console.log(x / y);
// sekund
console.log(x);

// 22
let sh = 3600;
let ch = 60;
let yy = 3600;
// soat
console.log(sh / yy);
// sekund
console.log(sh);
// 23
let shh = 3600;
let chh = 60;
let yyy = 3600;
// soat
console.log(shh / yyy);
// sekund
console.log(shh);
// minut
console.log(shh / chh);

h%10
h-(h%100)