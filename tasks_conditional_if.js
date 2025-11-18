// ЗАДАЧКИ НА СОСТАВЛЕНИЕ УСЛОВИЙ IF

//Проверка чисел в заданном диапазоне
console.log('№1');
let x = 12;

if(x === 100 || (x >= 10 && x <= 20)){
console.log(x);
}else{
console.log(`${x} - данное число не соответствует условию`);
}


//Проверка пароля
console.log('№2');
let password = "756%";

if(password.length >= 8 && (password.match(/[0-9]/) || password.match(/[!@#$%^]/))){
console.log(`Пароль: ${password} надежный`);
}else{
console.log('Слабый пароль. Создайте новый.');
}


//Проверка температуры
console.log('№3');
let temperature = 25;

if(temperature < -10){
console.log('Очень холодно');
} else if (temperature >= -10 && temperature <= 10){
console.log('Прохладно');
} else if (temperature >= 11 && temperature <= 24){
console.log('Тепло');
} else {
console.log('Жарко');
}


//Проверка комментария
console.log('№4');
let comment = "Ты дурак";

if(comment.trim() === ""){
console.log('Комментарий пустой');
} else if(comment.length < 5){
console.log('Комментарий слишком короткий');
} else if(comment.includes('дурак') || comment.includes('глупый')){
console.log('Комментарий содержит запрещённые слова');
} else {
console.log('Комментарий принят');
}


//Проверка имени пользователя
console.log('№5');
let userName = 'иван';
let isValid = true; //использовать флаг — isValid = true, и сбрасывать его при каждой ошибке

//используем if, так как несколько условий могут быть нарушены одновременно
if(userName === ""){ // проверяем, пустая ли строка
console.log('Имя не должно быть пустым'); // если пустая — выводим сообщение
isValid = false;
} if (userName.includes(" ")){ // проверяем, содержит ли имя пробелы
console.log('Имя не должно содержать пробелов'); 
isValid = false; 
} if (userName[0] !== userName[0].toUpperCase()){ // проверяем, начинается ли имя с заглавной буквы
console.log('Имя должно начинаться с заглавной буквы'); // если нет — выводим сообщение
isValid = false;
} if (!userName.match(/^[A-Za-zА-Яа-яЁё]+$/)){ // проверяем, состоит ли имя только из букв (латиница и кириллица)
console.log('Имя должно содержать только буквы'); // если есть цифры или символы — выводим предупреждение
isValid = false;
} if (isValid) {
console.log('Имя принято'); // если все проверки выше не сработали — имя корректное
}


//Проверка оценки студента
console.log('№6');
let grade = 89;

if(grade < 0 || grade > 100){
console.log('Оценка некорректна');
} else if (grade <= 49){
console.log('Неудовлетворительно');
} else if (grade >= 50 && grade <= 69){
console.log('Удовлетворительно');
} else if (grade >= 70 && grade <= 89){
console.log('Хорошо');
} else {
console.log('Отлично');
}


//Проверка итоговой оценки. Преобразование числовой оценки в буквенную
console.log('№7');
let gradeMath = 100;

if(gradeMath < 0 || gradeMath > 100){
console.log('Оценка некорректна');
} else if (gradeMath <= 59){
console.log('Буквенная оценка: F');
console.log('Требуется пересдача');
} else if (gradeMath >= 60 && gradeMath <= 69){
console.log('Буквенная оценка: D');
} else if (gradeMath >= 70 && gradeMath <= 79){
console.log('Буквенная оценка: C');
} else if (gradeMath >= 80 && gradeMath <= 89){
console.log('Буквенная оценка: B');
} else {
console.log('Буквенная оценка: A');
}


//Проверка итоговой оценки с помощью оператора switch. Преобразование числовой оценки в буквенную 
console.log('№8');
let gradePhysics = 80;
let letter;

if(gradePhysics < 0 || gradePhysics > 100){
console.log('Оценка некорректна');
} else {
if (gradePhysics <= 59) letter = "F";
else if (gradePhysics <= 69) letter = "D";
else if (gradePhysics <= 79) letter = "C";
else if (gradePhysics <= 89) letter = "B";
else letter = "A";

switch(letter) {
    case "F":
    console.log('Буквенная оценка: F');
    console.log("Требуется пересдача");
    break;
    case "D":
    console.log('Буквенная оценка: D');
    break;
    case "C":
    console.log('Буквенная оценка: C');
    break;
    case "B":
    console.log('Буквенная оценка: B');
    break;
    case "A":
    console.log('Буквенная оценка: A');
    break;
}
} 


//Проверка итоговой оценки с помощью тернарного оператора
console.log('№9');
let gradeChemistry = 93;
let result5 = (gradeChemistry < 60) ? "Требуется пересдача" : "Оценка принята";
console.log(result5);


//Проверка прав доступа по роли WordPress
console.log('№10');
let role = "editor";

switch(role) {
    case 'administrator':
    console.log('Полный доступ: управление сайтом, пользователями и плагинами');
    break;
    case 'editor':
    console.log('Доступ к редактированию записей и страниц других пользователей');
    break;
    case 'author':
    console.log('Можно создавать и публиковать свои записи');
    break;
    case 'contributor':
    console.log('Можно создавать записи, но нельзя публиковать');
    break;
    case 'subscriber':
    console.log('Только чтение контента');
    break;
}
 //Вынести Нет доступа в отдельную проверку

// Проверка прав доступа по нескольким ролям WordPress
console.log('№11');
let userRoles = ["editor", "author"]; // Массив ролей текущего пользователя
let hasAccess = false; // Флаг, который отслеживает, есть ли у пользователя хоть какие-то права
 
if(userRoles.includes('administrator')){ // Проверяем, есть ли роль 'administrator'
console.log('Полный доступ'); // Если есть — выводим сообщение о полном доступе
hasAccess = true; // Установить флаг доступа в true, если есть данная роль
}
if(userRoles.includes('editor')){
console.log('Редактирование чужих записей');
hasAccess = true;
}
if(userRoles.includes('author')){
console.log('Публикация своих записей');
hasAccess = true;
}
if(userRoles.includes('contributor')){
console.log('Создание записей без публикации');
hasAccess = true;
}
if(userRoles.includes('subscriber')){
console.log('Только чтение');
hasAccess = true;
} 
if (!hasAccess) { // или (hasAccess === false). Используется логическое отрицание
// Если ни одна роль не была найдена — флаг остался false.
// Если условие при инвертировании стало true, т. е. условие соблюдено, то тогда можно вывести "Нет доступа". 
// Если условие не соблюдается(при инвертировании true -> false), т. е. условие ложно -> не выводим "Нет доступа"
console.log('Нет доступа'); // Выводим сообщение об отсутствии доступа
}


//Валидация формы обратной связи
console.log('№12');
let name2 = "Иван";
let email = "lilia@example.com";
let message = "Привет! У меня вопрос по вашему продукту.";
let isValid2 = true;

if(name2 === ""){
console.log('Поле не должно быть пустым');
isValid2 = false;
}
if(!email.match(/@.+\.[a-z]{2,}$/i)){ //!email.includes('@') || !email.includes('.') -> Это условие не проверяет конкретный домен, а просто убеждается, 
// что в email есть хотя бы один @ и хотя бы одна точка . — где угодно. Поэтому для более строгой проверки лучше использовать регулярные выражения.
// match() — это метод строк в JavaScript, который используется для поиска соответствий по регулярному выражению.
console.log('Email должен содержать @ и .');
isValid2 = false;
}
if(message.length < 10){
console.log('Длина сообщения должна быть больше 10 символов');
isValid2 = false;
} 
if(isValid2){
console.log('Форма успешно отправлена');
}


//Проверка имени пользователя
console.log('№13');
let userName2 = "И46ан";
let isValid3 = true;
// if(userName2.startsWith(userName2.match(/^[0-9]/))){
// console.log('Имя не должно начинаться с цифры');
// isValid3 = false;
// }
// В случае, если имя НЕ начинается с цифры:
// userName2.match(/^[0-9]/) вернёт null -> userName2.startsWith(null)
// если не проверять, что match() вернул — и сразу передать результат в другой метод (например, startsWith()), то:
// userName2.startsWith(userName2.match(/^[0-9]/));
// Если match() вернёт null, ты передаёшь startsWith(null) — и это может привести к непредсказуемому поведению,
// особенно если потом сравнивать или обрабатывать результат.
// Чтобы контролироват результат лучше использовать .test(). test() всегда возвращает true или false — никакого null, никакого приведения типов
if(/[0-9]/.test(userName2)){
console.log('Имя не должно содержать цифры вообще');
isValid3 = false;
}
if(userName2.endsWith(" ")){
console.log('Имя не должно заканчиваться пробелом');
isValid3 = false;
}
if(userName2 === ""){
console.log('Имя не должно быть пустым');
isValid3 = false;
} 
if(isValid3){
console.log('Имя принято');
}