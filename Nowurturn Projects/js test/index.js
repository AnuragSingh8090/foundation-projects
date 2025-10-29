const frames = document.querySelectorAll('iframe');
const leftBtn = document.querySelector('#leftSwipe');
const rightBtn = document.querySelector('#rightSwipe');
const frameContainer = document.querySelector('.mapScroll');
let length= (frames[0].clientWidth/window.innerWidth)*100;

frames.forEach(function(element,index){
  element.style.left=`${index*100}%`;
})
let flag = 0;

leftBtn.addEventListener('click',function(){
  if(flag > 0){
    flag--;
    frameContainer.style.transform=`translateX(-${length*flag}vw)`;
    console.log(flag)
  }
})

rightBtn.addEventListener('click',function(){
  if(flag<frames.length-1){
    flag++;
    frameContainer.style.transform=`translateX(-${length*flag}vw)`;
    console.log(flag);
  }
})
 