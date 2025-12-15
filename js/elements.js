const elementsMove = () => {
    const moveSticker = () => {
        const sticker = document.querySelector('.sticker')

        sticker.style.right = -29 + '%'
    }
    setTimeout(moveSticker, 5000)
}
elementsMove()
const movePen = () => {
    const pen = document.querySelector('.pen')
    const link = document.querySelector('.pen-link')
    const animate = () => {

        let pos = 0;
        const frame = () => {
            if (pos < 300) {
                pos++;
                pen.style.transform = `translateX(-${pos / 20}%) translateY(-${pos / 5}%) rotate(${pos / 4}deg)`;
                pen.style.left = -5 + '%'
                pen.style.zIndex = 50
                link.style.bottom = `${pos / 3}%`
                link.style.transform = `rotate(-${pos /6}deg)`
                requestAnimationFrame(frame);
            }
        }
        requestAnimationFrame(frame);
    }
    pen.addEventListener('click', animate)
}
movePen()
