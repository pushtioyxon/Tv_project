//* 1 .charAt
// let a = 'azim'
// let dlin = a.length
// let b = a.charAt(dlin-1) //todo method .charAt(index) --- извлекает элемент по индексу 
// a
// console.log(dlin);

// console.log(b);
// ====================

//* 2 .slice()

let myName = 'azimbek'

let sliceMyName = myName.slice(-2, -4) //todo это метод массивов и строк, который возвращает новый массив или строку, вырезав часть исходного без изменения оригинала. принемает .slice(start, end+1) или только start и он сам дойдёт до конца 
// //todo он также принемает отрицательные числа пример:
let sliceNegative = myName.slice(-4, -1) //! от есть если дать start = -4 он будет считать index с конца до начала !
console.log(sliceNegative);
//========================

//* 3 .substring() --- работает точно как slice но не принемает отрицательные числа !

// let MomName = 'dilnoza'

// let sub = MomName.substring(1, 3+1)
// let NegativeSub = MomName.substring(-3) //! Нельза так >>> бидет просто  dilnoza
// console.log(NegativeSub);

//* .toLowerCase() |  toUpperCase |

//* .replace() --- берёт кусок элемента и меняет его на указанный 

// let country = 'Uzbekistan'

// let change = country.replace(1, '') //todo 'an' >>> to 'ban' result is 'Uzbekistban' 
// // let change2 = country.replace(-'a','b')
// console.log(change);


//* .repeat(number) --- выводит элемент 10 20 раз смотря сколько ты указал 

// let Word = 'word '
// Word.includes('not')

// let Repeat = Word.repeat(19)

// console.log(Repeat);

// console.log(2/3);