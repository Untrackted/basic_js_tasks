(() => {
const divElements = document.querySelectorAll('div');
for(const el of divElements) el.style.border = '1px solid red'; // Внутри тела цикла всего одна инструкция. В такой ситуации можно опустить фигурные скобки
// НО блок с собственной областью видимости, при этом создатся!
})();