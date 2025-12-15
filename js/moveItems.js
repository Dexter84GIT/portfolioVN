document.addEventListener('DOMContentLoaded', function() {
    const joystick = document.querySelector('.joystick'); // Элемент с классом joystick
    const casesSection = document.querySelector('.cases'); // Элемент с классом cases

    // Функция для проверки прокрутки
    function checkScroll() {
        // Проверяем, находится ли секция cases в видимой области экрана
        if (isElementInViewport(casesSection)) {
            // Если она видима, добавляем класс move к joystick
            joystick.classList.add('move');
        } else {
            // Если не видима, убираем класс move
            joystick.classList.remove('move');
        }
    }

    // Функция для проверки, находится ли элемент в видимой области экрана
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top < window.innerHeight && // Проверяем верхнюю границу
            rect.bottom > 0 && // Проверяем нижнюю границу
            rect.left < window.innerWidth && // Проверяем левую границу
            rect.right > 0 // Проверяем правую границу
        );
    }

    // Добавляем обработчики событий для прокрутки и изменения размеров окна
    window.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll); // Обработка изменения размеров окна
});