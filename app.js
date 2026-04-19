'use strict'

const darkBtn = document.querySelector('.btn:first-child');
const lightBtn = document.querySelector('.btn:last-child');

function triggerFade() {
    document.body.classList.remove('fade');
    void document.body.offsetWidth; // força o navegador resetar a animação
    document.body.classList.add('fade');
}

darkBtn.addEventListener('click', function(){
    document.body.className = 'dark-theme';
    triggerFade();
});

lightBtn.addEventListener('click', function(){
    document.body.className = 'light-theme';
    triggerFade();
});