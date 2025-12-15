<body>
    <div class="wrapper" id="well">
        <section class="header" id="desktop">
            <div class="modal-wrapper">
                <div class="modal">
                    <img src="<?php bloginfo('template_directory'); ?>/img/list.png" alt="list">
                    <form action="post" class="modal-form">
                        <div class="modal-row  modal-text">
                            <p>Имя</p>
                            <input type="text">
                        </div>
                        <div class="modal-row modal-text">
                            <p>Телефон</p>
                            <input type="text">
                        </div>
                        <div class="modal-row radio-row">
                            <p>Способ связи</p>
                            <div class="radio-column">
                                <input type="radio" name="radio" id="telegram" checked>
                                <label for="telegram">Telegram</label>
                            </div>
                            <div class="radio-column">
                                <input type="radio" name="radio" id="whatsapp">
                                <label for="whatsapp">WhatsApp</label>
                            </div>
                        </div>
                        <div class="modal-row modal-submit">
                            <input type="submit" value="Отправить">
                        </div>
                    </form>
                </div>
            </div>
            <!-- <audio autoplay src="/audio/resistance.mp3"></audio> -->
            <a class="keyboard" href="#cases">
                <img src="<?php bloginfo('template_directory'); ?>/img/keyboard2.png" alt="keyboard">
                <p class="keyboard-link link"><span>Посмотреть</span> работы</p>
            </a>
            <a class="photo" href="#bio">
                <div class="photo-card">
                    <img src="<?php bloginfo('template_directory'); ?>/img/nick.jpg" alt="photo">
                    <div class="photo-description">
                        <p>Никита, fullstack-разработчик</p>
                        <p>Телега: @nzaicev</p>
                        <div class="photo-heart">
                            <img src="<?php bloginfo('template_directory'); ?>/img/heart.webp" alt="heart">
                        </div>
                    </div>
                </div>
                <p class="photo-link link"><span>Почитать</span> биографию</p>
            </a>
            <a href="https://t.me/nzaicev" class="phone move" target="_blank">
                <p class="phone-link link"><span>Связаться</span> в telegram</p>
                <div class="phone-image">
                    <img src="<?php bloginfo('template_directory'); ?>/img/tg.webp" alt="tg">
                </div>
            </a>
            <a class="pen">
                <img src="<?php bloginfo('template_directory'); ?>/img/pen.png" alt="pen">
                <p class="pen-link link"><span>Оставить</span> заявку</p>
            </a>
            <a class="headphones">
                <img src="<?php bloginfo('template_directory'); ?>/img/headphones.png" alt="headphones">
                <p class="headphones-link link"><span>Послушать</span> музыку</p>
            </a>
            <a class="joystick move" href="#game">
                <p class="joystick-link link"><span>Поиграться</span> в игру</p>
                <img src="<?php bloginfo('template_directory'); ?>/img/joystick.webp" alt="joystick">
            </a>
            <div class="coffee move">
                <img src="<?php bloginfo('template_directory'); ?>/img/coffee.png" alt="coffee">
            </div>
            <nav class="sticker">
                <img src="<?php bloginfo('template_directory'); ?>/img/sticker.png" alt="sticker">
                <ul class="menu" id="menu">
                    <li class="active" data-menuanchor="desktop">
                        <a href="#desktop" title="desktop">Рабочий стол</a>
                    </li>
                    <li data-menuanchor="cases">
                        <a href="#cases" title="cases">Посмотреть работы</a>
                    </li>
                    <li data-menuanchor="game">
                        <a href="#game" title="game">Поиграть в игру</a>
                    </li>
                    <li data-menuanchor="bio">
                        <a href="#bio" title="bio">Почитать биографию</a>
                    </li>
                    <!-- <li><a href="/">Почитать биографию</a></li> -->
                    <li><a href="/">Связаться в telegram</a></li>
                    <!-- <li><a href="/">Посмотреть работы</a></li> -->
                    <li><a href="/">Оставить заявку</a></li>
                    <li><a href="/">Послушать музыку</a></li>
                    <!-- <li><a href="/">Поиграть в игру</a></li> -->
                </ul>
            </nav>
        </section>
        <section class="cases" id="cases">
            <div class="container">
                <p>cases</p>
            </div>
        </section>
        <section class="game " id="game">
            <div class="container">
                <p>game</p>
            </div>
        </section>
        <section class="bio " id="bio">
            <div class="container">
                <p>bio</p>
            </div>
        </section>
    </div>