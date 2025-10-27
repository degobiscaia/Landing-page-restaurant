const menu = document.getElementById('open');
const close = document.getElementById('close');
const navMenu = document.getElementById('nav-menu');
const NavList = document.getElementById('responsive-list');
const View = document.getElementById('view');
const ViewOpnions = document.getElementById('view_more');


navMenu.addEventListener("click", ()=>{
    if(menu.style.display!='block'){
      menu.style.display='block'
      close.style.display='none'
      NavList.style.display='none'
      
    } else {
        menu.style.display='none'
        close.style.display='block'
        NavList.style.display='block'
    }
});

View.addEventListener("click", ()=>{
  ViewOpnions.style.display='block';
  View.style.display='none';
});

ScrollReveal().reveal('.nav-bar', {
  origin: 'top',
  duration: 4000,
  distance: '20%'
});

ScrollReveal().reveal('.cta', {
  origin: 'right',
  duration: 4000,
  distance: '20%'
});

ScrollReveal().reveal('.banner', {
  origin: 'left',
  duration: 3000,
  distance: '20%'
});

ScrollReveal().reveal('#catalog-dishes', {
  origin: 'right',
  duration: 3000,
  distance: '20%'
});

ScrollReveal().reveal('#chef', {
  origin: 'left',
  duration: 2000,
  distance: '20%'
});

ScrollReveal().reveal('#cta-about', {
  origin: 'right',
  duration: 2000,
  distance: '20%'
});

ScrollReveal().reveal('.clients-reviews', {
  origin: 'right',
  duration: 2000,
  distance: '20%'
});
