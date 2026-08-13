
function clockFn() {
    const clockElement = document.getElementById('digital-clock');

    setInterval(() => {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();

        hours = hours < 10 ? '0' + hours : hours;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;

        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }, 1000);
}



clockFn();


function sliderFn(){
    const slides = document.querySelectorAll('.slide'),
        paginationBtns = document.querySelectorAll('.pagination-btns button'),
        paginationBtnsWrapper = document.querySelector('.pagination-btns');

    let activeIndex = 0;

    function renderSlides(){
        slides.forEach((slide, index)=>{
            if (activeIndex === index) {
                slide.classList.add('active')
            } else {
                slide.classList.remove('active')
            }
        })

        paginationBtns.forEach((btn, index)=>{
            if (activeIndex === index) btn.classList.add('active')
            else btn.classList.remove('active')
        })
    }

    renderSlides();

    function goToNextSlide(){
        if(activeIndex === slides.length - 1){
            activeIndex = 0;
            renderSlides()
        }else{
            activeIndex++;
            renderSlides()
        }
    }

    function goToPrevSlide(){
        if(activeIndex === 0){
            activeIndex = slides.length - 1;
            renderSlides()
        }else{
            activeIndex--;
            renderSlides()
        }
    }

    
   


    document.addEventListener('keyup', (e)=>{
        if(e.code === 'ArrowRight'){
            goToNextSlide();
        }
        if(e.code === 'ArrowLeft'){
            goToPrevSlide();
        }
    })



   
    let sliderInterval = setInterval(() => {
        goToNextSlide();
    }, 5000);

    const sliderWrapper = document.querySelector('.slider-wrapper');

    sliderWrapper.addEventListener('mouseenter', () => {
        clearInterval(sliderInterval);
    });

    sliderWrapper.addEventListener('mouseleave', () => {
        sliderInterval = setInterval(() => {
            goToNextSlide();
        }, 5000);
    });
}

sliderFn();