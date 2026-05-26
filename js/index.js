/* 효과별로 함수를 만든다. 
function 함수명(){

}

*/ 

function mainSlider(){
  const visual = document.querySelector('.main-visual');
  const slides = document.querySelectorAll('.visual-slide');
  const prevBtn = document.querySelector('.visual-button-prev');
  const nextBtn = document.querySelector('.visual-button-next');
  
  if (!visual || slides.length === 0 || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  const slideCount = slides.length;

  function moveSlide(index){
    visual.style.transform = `translateX(-${index * 100}%)`;
    currentIndex = index;
  }

  nextBtn.addEventListener('click', function(){
    let nextIndex = (currentIndex + 1) % slideCount; 
    moveSlide(nextIndex);
  });

  prevBtn.addEventListener('click', function(){
    let prevIndex = (currentIndex - 1 + slideCount) % slideCount; 
    moveSlide(prevIndex);
  });

  setInterval(function(){
    let autoIndex = (currentIndex + 1) % slideCount;
    moveSlide(autoIndex);
  }, 3000);
}

function handleScrollReveal(){
  const reveals = document.querySelectorAll('.reveal');
  
  if (reveals.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      } else {
        entry.target.classList.remove('active');
      }
    });
  }, { 
    threshold: 0.1 
  });

  reveals.forEach(el => observer.observe(el));
}
function handleNav() {
  const header = document.querySelector('header');
  const navBg = document.querySelector('.nav-bg');
  const subs = document.querySelectorAll('.sub');

  if (!header || !navBg) return;

  header.addEventListener('mouseenter', () => {
    navBg.classList.add('on');
    subs.forEach(sub => {
      sub.style.display = 'block';
    });
  });

  header.addEventListener('mouseleave', () => {
    navBg.classList.remove('on');
    subs.forEach(sub => {
      sub.style.display = 'none';
    });
  });
}

function initStoreMoreButton(){
  const cardsPerLoad = 4; 
  const storeCards = document.querySelectorAll('.store-card');
  const moreBtn = document.getElementById('moreBtn');
  
  if (storeCards.length === 0 || !moreBtn) return;

  let currentVisibleCount = cardsPerLoad;

  storeCards.forEach((card, index) =>{
    if (index >= currentVisibleCount){
      card.style.display = 'none';
    } else{
      card.style.display = ''; //
    }
  });

  if (storeCards.length <= currentVisibleCount){
    moreBtn.style.display = 'none';
  } else{
    moreBtn.style.display = '';
  }

  moreBtn.onclick = function(){
    const nextVisibleCount = currentVisibleCount + cardsPerLoad;

    storeCards.forEach((card, index) =>{
      if (index >= currentVisibleCount && index < nextVisibleCount){
        card.style.display = '';
      }
    });

    currentVisibleCount = nextVisibleCount;

    if (currentVisibleCount >= storeCards.length){
      moreBtn.style.display = 'none';
    }
  };
}

function initMySwipers() {
  var swiper = new Swiper(".mySwiper", {
    spaceBetween: 50,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });

  var swiper2 = new Swiper(".mySwiper2", {
    direction: "vertical",
    spaceBetween: 50,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
  
  return { swiper1: swiper, swiper2: swiper2 };
}



//image slide
const slides = document.querySelectorAll('.slide');
let current = 0;

function showSlide(index){

  slides.forEach((slide)=>{
    slide.classList.remove('active');
  });

  slides[index].classList.add('active');
}

setInterval(()=>{

  current++;

  if(current >= slides.length){
    current = 0;
  }

  showSlide(current);

},3000);

/* 아코디언 */
const buttons = document.querySelectorAll('.faq_question');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const faqItem = btn.parentNode; 
    const isActive = faqItem.classList.contains("active");  

    removeActiveClasses();

    if (!isActive) {  
      faqItem.classList.add("active");
    };
  });
});

function removeActiveClasses() {
  buttons.forEach((btn) => {
    btn.parentNode.classList.remove("active");
  });
};

function initAll(){
  mainSlider();
  handleScrollReveal();
  handleNav(); 
  initStoreMoreButton ();
  initMySwipers();
  removeActiveClasses();
}
window.addEventListener('DOMContentLoaded', initAll);