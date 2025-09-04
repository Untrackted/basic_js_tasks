let year = 1998;
let weight = 165;
let age = 17;

console.log(year);
console.log(weight);
console.log(age);


let width = 12.5;
let height = 10.1;
console.log(width * height);


let counter = 0

console.log("Список пользователей:");

let user1 = "Аня"
counter++;
console.log(counter + ")" + user1);

let user2 = "Василий"
counter++;
console.log(counter + ")" + user2);

let user3 = "Ирина"
counter++;
console.log(counter + ")" + user3);

let user4 = "Женя"
counter++;
console.log(counter + ")" + user4);

let user5 = "Татьяна"
counter++;
console.log(counter + ")" + user5);



// let count = 2 // Количество товара
// let price = 220 // Цена товара
// let percent = 15 // Скидка в процентах

//Введите ваше решение ниже
// let count = 1;
// let price = 220;
// let percent = 15;
let countPrice = count*price;
let discount = (countPrice / 100)*percent;
let total = countPrice - discount;
console.log('Итоговая стоимость: ' + total);



// let count = 3 // Ко-во
// let price = 110 // Цена товара
// let percent = 14 // Скидка в процентах

//Введите ваше решение ниже
let countPrice = count * price;
let discount = (countPrice / 100) * percent;
let total = Math.floor(countPrice - discount);
console.log('Стоимость покупки: ' + total + ' руб');


let a = 12;
let b = 5;

let result = Math.min (a,b);
console.log (result);



let a = 43;
let b = 12;
let c= 7;

let result = Math.max(a, b, c);
console.log(result);



let age = 2023 - 1997;
let result = `Возраст пользователя: ${age}`;
console.log(result);


let number = 7;

if (number > 5) {
  console.log("Условие выполнено");
}

