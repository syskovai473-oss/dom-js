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

const checkbox = document.querySelector('#remember');
checkbox.checked = true;

//С помощью js измените текст кнопки на «Войти».

const btn = document.querySelector('#btn').value = "Войти";

//Задание 3
//С помощью js создайте на странице новый элемент – ссылку с нестандартным hover-эффектом, 
// текстом «ссылка на сайт». При клике на ссылку открывается сайт нашего вуза в соседней вкладке браузера.

const container = document.querySelector('.content');
let link = document.createElement('a'); //создание ссылки
link.classList.add('linkSite');
console.log(link.getAttribute('href'));
link.setAttribute('href', 'https://midis.ru/')
link.setAttribute('target', '_blank');
link.textContent = "ссылка на сайт";
container.append(link);


//Задание 4
//1.Создайте любым способом (без js) svg-изображение, примерно, как на рисунке справа. 
//2.Сверстайте кнопку с текстом Пуск.
//3. при клике на кнопку шарик начинает подниматься вверх.
const move = document.querySelector('.start')
move.addEventListener('click', function(event)
{
    event.preventDefault();
    const svg = document.querySelector('g');
    svg.classList.remove('barabashka');
    svg.classList.add('barabashka');
    console.log(svg);
});