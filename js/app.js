let headerTag=document.querySelector("#header")
let headerLogo=document.querySelector("header img")
window.addEventListener("scroll",()=>{
    if(window.scrollY>=300){
        headerTag.style.top="0px"
        headerLogo.style.height="80px"
    }
    else{
        headerTag.style.top="20px"
        headerLogo.style.height="100px"
    }
})

/* -------------------------Education-------------------------------  */

$('#resourcesSlider').owlCarousel({
    loop: true,
    items: 3,
    margin: 20,
    nav: false,

    responsive: {
        0: {
            items: 1,
            autoplay: false,
            autoplayTimeout: 3000,
        },
        600: {
            items: 2,
            autoplay: true,
            autoplayTimeout: 3000,

        },
        1000: {
            items: 3,

        }
    }
})

/* -------------------------------Gallery----------------------------------- */

$('#ChooseUsSliderT').owlCarousel({
    loop: true,
    items: 4,
    margin: 20,
    nav: false,

    responsive: {
        0: {
            items: 1,
            autoplay: true,
            autoplayTimeout: 3000,
        },
        600: {
            items: 1,
            autoplay: true,
            autoplayTimeout: 3000,

        },
        1000: {
            items: 3,

        }
    }
})

$('#ChooseUsSlider').owlCarousel({
    loop: true,
    items: 4,
    margin: 20,
    nav: false,

    responsive: {
        0: {
            items: 1,
            autoplay: true,
            autoplayTimeout: 3000,
        },
        600: {
            items: 1,
            autoplay: true,
            autoplayTimeout: 3000,

        },
        1000: {
            items: 3,

        }
    }
})


let iframeElement=document.querySelector("iframe")
    let allVideoBtn=document.querySelectorAll(".btnVideo")

    allVideoBtn.get

   allVideoBtn.forEach((btn)=>{
   
        btn.addEventListener("click",()=>{
          
           let videoPath=  btn.getAttribute("data-src")
                

                iframeElement.src=videoPath
            
        })
        
   })