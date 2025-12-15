const modal = () => {
    const body = document.querySelector('.header')
    const wrapper = document.querySelector('.modal-wrapper')
    const btn = document.querySelector('.pen')

    body.addEventListener('click', (e) => {
        e.preventDefault()
        if (e.target.closest('.pen')) {
            wrapper.classList.add('open')
        }
        if ((!e.target.closest('.modal')) && (e.target.closest('.modal-wrapper'))) {
            wrapper.classList.remove('open')
        }
    })
}
modal()