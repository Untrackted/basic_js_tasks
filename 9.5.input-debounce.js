(() => {
    const WAIT_TIME_MS = 300;

    const textInput = document.createElement('input');
    const display  = document.createElement('div');

    let timeout;

    textInput.addEventListener('input', () => { // данная стрелочная функция является замыканием, 
    // поскольку работает с тремя переменными из внешней области видимости (timeout, WAIT_TIME_MS, display)
    // В функции мы реагируем на любой ввод пользователя
        clearTimeout(timeout); // предотварит вызов функции в том случае, если 300мс еще не прошло  
        timeout = setTimeout( () => { // с помощью функции setTimeout () мы устанавливаем отложенный вызов функции, 
        // в качестве первого параметра передаем функцию, которую нужно выполнить display, 
        // а в качестве второго параметра указываем WAIT_TIME_MS количество мс, которое должно пройти перед тем, как выпониться функция
            display.textContent = textInput.value;
        }, WAIT_TIME_MS);
    });

    document.addEventListener('DOMContentLoaded', () => {
            document.body.append(textInput);
            document.body.append(display);
    });

}) ();