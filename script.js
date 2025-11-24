let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}


let st = ScrollReveal({
    distance: '150%',
    duration:5000,
    delay:400,
    reset:true,
});

st.reveal('.text', { delay: 200, origin: 'top' });
st.reveal('.form-container', { delay: 400, origin: 'left' });
st.reveal('.heading', { delay: 200, origin: 'top' });
st.reveal('.ride-container .box', { delay: 200, origin: 'top' });
st.reveal('.service-container .box', { delay: 200, origin: 'top' });
st.reveal('.about-container', { delay: 200, origin: 'top' });
st.reveal('.reviews-container', { delay: 200, origin: 'top' });
st.reveal('.news-letter', { delay: 200, origin: 'top' });