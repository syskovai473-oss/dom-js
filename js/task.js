const elementText = document.querySelector('.test-text');
elementText.innerHTML = "Привет, <b>мир!</b> Меня зовут <i>Ирина</i>";
console.log(elementText);

elementText.style.background = 'aqua';
elementText.style.color = 'blue';
elementText.style.border = '2px solid blue';

//С помощью js поле email заполните значением mail@mail.ru и сделайте его неактивным.
const stringEmail = document.getElementById('email');
stringEmail.value = "mail@mail.ru";
stringEmail.disabled = true;
console.log(stringEmail);

//С помощью js поставьте галочку в checkbox.



//С помощью js измените текст кнопки на «Войти».

//Задание 3
//С помощью js создайте на странице новый элемент – ссылку с нестандартным hover-эффектом, 
// текстом «ссылка на сайт». При клике на ссылку открывается сайт нашего вуза в соседней вкладке браузера.

//Задание 4
//1.Создайте любым способом (без js) svg-изображение, примерно, как на рисунке справа. 
//2.Сверстайте кнопку с текстом Пуск.
//3.С помощью js реализуйте функционал – при клике на кнопку шарик начинает подниматься вверх.
