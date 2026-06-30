document.addEventListener('DOMContentLoaded', () => {
const button = document.createElement('button');

let count = 0;

function increment(){
    button.textContent = count++; // count используется из внешней (let count = 0;) по отношению к функции области видимости, 
    // это означает, что эта функция является замыканием
}

increment();
button.addEventListener('click', increment);
document.body.append(button);
}); 