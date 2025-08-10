document.addEventListener('DOMContentLoaded', () => {
  const navbarHidden = document.querySelector('.navbar-hidden-icon');
  const navbarLinks = document.querySelector('.navbar-links1');

  navbarHidden.addEventListener('click', () => {
    navbarLinks.classList.toggle('show');//add or remove class 'show' when toggling 
  });
})

// slide image
const slide1 = document.getElementById('slide1');
const slide2 = document.getElementById('slide2');
const slide3 = document.getElementById('slide3');

const slides = [slide1, slide2, slide3];
let currentSlide = 0;

setInterval(() => {
  slides.forEach(slide => slide.style.display = 'none');
  slides[currentSlide].style.display = ''; // show the element default display. ex: <div> display "block"
  currentSlide = (currentSlide + 1) % slides.length; 
  console.log('Slide changed');
}, 5000);