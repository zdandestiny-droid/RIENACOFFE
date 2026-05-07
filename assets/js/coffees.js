const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}
const navLink = document.querySelectorAll('.nav-link');

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction));

const shadowHeader = () =>{
    const header = document.getElementById('header');
    this.scrollY >= 50 ? header.classList.add('shadow-header')
                       : header.classList.remove('shadow-header');
} 
window.addEventListener('scroll', shadowHeader)

const swiperPopular = new Swiper('.popular-swiper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 32,
  slidesPerView: 1,
  centeredSlides: true,
  centeredSlidesBounds: true,
  slideToClickedSlide: true,

  breakpoints: {
    1150: {
      slidesPerView: 3,
      centeredSlides: true,
      centeredSlidesBounds: true,
      spaceBetween: 30,
    }
  }
})
const scrollUp = () =>{
    const scrollUp = document.getElementById('scroll-up')
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
                        : scrollUp.classList.remove('show-scroll')

}
window.addEventListener('scroll', scrollUp)

const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
    const scrollDown = window.scrollY

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttributeNS('id'),
              sectionClass = document.querySelector('.nav-menu a[href*=' + sectionId + ']')

        
        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
        }else{
            sectionsClass.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay:300,
})

sr.reveal(`.popular-swiper, .footer-container, .footer-copy`)
sr.reveal(`.home-shape`, {origin: 'bottom'})
sr.reveal(`.home-coffee`, {delay: 1000, distance:'200px', duration: 1500 })
sr.reveal(`.home-splash`, {delay: 1600, scale: 0, duration: 1500 })
sr.reveal(`.home-bean, .home-bean-2`, {delay: 2200, scale: 0, duration: 1500, rotate: {z:180}})
sr.reveal(`.home-ice, .home-ice-2`, {delay: 2600, scale: 0, duration: 1500, rotate: {z:180}})
sr.reveal(`.home-leaf`, {delay: 2800, scale: 0, duration: 1500, rotate: {z:90}})
sr.reveal(`.home-title`, {delay: 3500 })
sr.reveal(`.home-data, .home-sticker`, {delay: 4000 })
sr.reveal(`.about-data`, {origin: 'left'})
sr.reveal(`.about-images`, {origin: 'right'})
sr.reveal(`.about-coffee`, {delay: 1000})
sr.reveal(`.about-leaf, .about-leaf-2`, {delay: 1400, rotate: {z:90}})
sr.reveal(`.product-card, .contact-info`, {interval:100})
sr.reveal(`.contact-shape`, {delay: 600, scale: 0})
sr.reveal(`.contact-delivery`, {delay: 1200})








