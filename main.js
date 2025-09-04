console.log("Hello, World!");

// Числа
let digit = 25;
let fract = 25.03;
let exp = 2e10; //20000000000
let expSmall = 2e-03; // 0.002
let expFract = 1.25e3; // 1250
let expFractSmall = 1.25e-3; // 0.00125
let fract1 = 25.; // 25 целых и нулевая дробная часть
let fract2 = .25;

let dec = 9;
let bin = 0b1001; // для двоичной записи ставим перед числом 0b

//8 система счисления

let oct = 0o10;

// 16 система счисления (используется в css)

let x = 0x1b; // 27
let X = 0x1B; //27

// Математические операторы

let g = 10 + 5; // 15
let h = 10 - 5; // 5
let j = 10 * 5; // 50
let l = 10 / 5; // 2
let f = 10 % 3; // 1

// Приоритеты

let complex = 10 + 5 * 10 - 8 / 2; // 56
let complex2 = (10 + 5) * (10 - 8) / 2; // 15

// Инкремент (увеличение переменной) и декремент (уменьшение переменной)

let r = 10;
r++; // 11
r--; // 10
// префиксная запись
++r; // 11
--r; // 10

console.log(r++); // 10
console.log(r); // 11
console.log(r--); // 11
console.log(r); // 10

// Присвоение с операцией

// m += 5; // a = a + 5;
// m -= 5;
// m *= 3;
// m /= 4;
// m %= 5;

//Практика работы с числами

/*
Вычисляем количество квартир в доме.
Дано количество подъездов, этажей и квартир на одном этаже.
Нужно вывести количество квартир в одном подъезде и во всем доме.
*/

// кол-во подъездов
let entrances = 4;
// кол-во этажей 
let floors = 9;
// кол-во квартир на этаже
let flatsPerFloor = 4;

let flatsPerEntrance = floors * flatsPerFloor;
console.log('Квартир в подъезде', flatsPerEntrance);

let flats = entrances * flatsPerEntrance;
console.log('Всего квартир в доме', flats);

/*
Пропорции для рецепта Кровавой Мэри.
Даны пропорции ингредиентов для Кровавой Мэри и объем напитка, который
нужно получить. Вычислить необходимый объем ингредиентов из этих данных.
*/

// ингридиенты
let vodka = 50;
let tomatoJuice = 120;
let lemonJuice = 10;
let tabasco = 1;
let worcester = 1;

// желаемый объем напитка

let volume = 500;

// коэффициент для получения объема ингредиента 

let k = (vodka + tomatoJuice + lemonJuice + tabasco + worcester) / volume;

// сколько нужно водки для желаемого объема Кровавой Мэри

console.log(vodka * k);

/*
Вычисление дискримента и решения квадратного уравнения 
а*x*x + b*x + c = 0
Даны параметры a, b и с для квадратного уравнения.
Нужно вывести возможные значения х этого уравнения.
*/

let a = 3;
let b = 5;
let c = 10;

let d = b * b - 4 * a * c;

// корень дискрименанта

/*Старое решение
let dRoot = Math.sqrt(d);
console.log('x1 = ', (-b + dRoot) / (2 * a));
console.log('x2 = ', (-b + dRoot) / (2 * a));
*/

if (d < 0) {
    console.log('Квадратное уравнение не имеет решений');
} else if (d === 0) {
    let x = -b / (2 * a);
    console.log('Квадратное уравнение имеет одно решение, x = ' + x);
} else {
    let dRoot = Math.sqrt(d);
    let x1 = (-b + dRoot) / (2 * a);
    let x2 = (-b - dRoot) / (2 * a);
    console.log('Квадратное уравнение имеет 2 решения\n:x1 = ${x1}\nx2 = ${x2}');
}

/*
Вычисляем n чисел ряда Фибоначчи.
Каждое следующее число - сумма двух предыдущих.
*/

let n = 10;
let current = 0;
let prev = 1;
let prevPrev = 0;

while (n-- > 0) {
    prevPrev = prev;
    prev = current;
    current += prevPrev;
    console.log(current);
}

//Конкатенация

let str1 = 'Первая строка';
let str2 = 'Вторая строка';

let concat = str1 + '\n' + str2; // Первая строка\nВторая строка

let tickConcat = `${str1}
${str2}`; // Первая строка\\nВторая строка
let greetings = 'Привет';
let name = 'Тимофей';
console.log(`${greetings}, ${name}! Добро пожаловать!`); 

console.log('"Кавычка в кавычках: \'"');
console.log("'Кавычка в кавычках: \"'");
console.log(`'Кавычка в кавычках: \`'`);
console.log('Символ табуляции: \t');
console.log('Обратный слэш: \\');
console.log('\x31');
console.log('\u0031');
console.log('\u{1F354}');


let day = 'Вторник';

switch (day) {
    case 'Понедельник':
    case 'Вторник':
    case 'Среда':
    case 'Четверг':
    case 'Пятница':
    console.log(day + ' - это будний день');
    break;
    case 'Cуббота':
    case 'Воскресенье':
    console.log(day + ' - это выходной день');
    break;
    default:
    console.log('Я не слышал о дне недели, который называется ' + day);
}

// Тернарный оператор

let s = 0;
if (Math.random() > 0.5) {
    s = 10;
} else  {
    s = 20;
}

// то же самое 

s = Math.random() > 0.5 ? 10 : 20;

// плохой пример

let age = 23;
let isAdult = age > 18 ? true : false;


// нужно так

let isAdultDoneRight = age > 18;

///////////

let day = 'Воскресенье';

//Суббота или воскресенье

if (day === 'Суббота' || day === 'Воскресенье') {
    console.log(day + ' - это выходной');
} else {
    console.log(day + ' - это точно не выходной');
}

let password = '******';

//Длина больше 3 и меньше 26

if (password.length > 3 && password.length < 26) {
    console.log('Допустимый пароль');
}else {
    console.log('Такой пароль не подходит');
}

let x = 8;

// приоритет - сначала &&, потом ||
if (x === 13 || x > 0 && x < 11) {
    console.log('x - число 13 или число от 1 до 10 ');
}

let f = 102; //123

// управление приоритетом с помощью скобок
if ((f % 3 === 0 || f % 2 === 0 ) && x > 100) {
    console.log('f делится на 3 или на 2 и f больше 100');
}

let f = 101; // не делится ни на 2, ни на 3

//инвертируем условие
if (!(f % 3 === 0 || f % 2 === 0) && x > 100) {
    console.log('f не делится ни на 2, ни на 3 и f больше 100');
}