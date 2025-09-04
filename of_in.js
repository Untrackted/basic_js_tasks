// Циклы for of, for in

//Цикл for of

let fruits = ['Яблоко', 'Банан', 'Апельсин', 'Ананас', 'Дыня'];
console.log('Сегодня я съел:');
for (let fruit of fruits) {
    console.log(fruit);
}

//Цикл for in

let rating = ['Катя', 'Вася', 'Маша', 'Петя', 'Лена'];
console.log('Рейтинг студентов:');
for (let i in rating) {
    console.log(`${parseInt(i) + 1} место: ${rating[i]}`);
}

