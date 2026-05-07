let gameSq=[];
let userSq=[];
let btns=['yellow','red','purple','green'];

let started=false;
let level=0;
let h3=document.querySelector('h3');


document.addEventListener('keypress',()=>{
    if(started==false)
    {
        console.log('Game start');
        started=true;

         levelUp();
    }
   
});

function gameFlash(randBtn){
randBtn.classList.add("flash");
   setTimeout(function () {
      randBtn.classList.remove("flash");
   },250);
}

function userFlash(randBtn){
randBtn.classList.add("userflash");
   setTimeout(function () {
      randBtn.classList.remove("userflash");
   },250);
}


function levelUp(){
    userSq=[];
    level++;
    h3.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    gameSq.push(randColor);
    gameFlash(randBtn);
}

function checkAns(idx){
  
  if(userSq[idx]===gameSq[idx]){
    if(userSq.length===gameSq.length){
       setTimeout(levelUp,1000);
    }
  }
  else{
    h3.innerHTML=`Game over! Your score was<b>${level}</b><br>Press any key to start`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
    },250);
    reset();
  }
}


function btnPress(){
    let btn=this;
    userFlash(btn);

    userColor=btn.getAttribute("id");
    userSq.push(userColor);

    checkAns(userSq.length-1);
}
let allBtn = document.querySelectorAll('.btn');
for(btn of allBtn){
    btn.addEventListener('click',btnPress);
}

function reset(){
    started=false;
    gameSq=[];
    userSq=[];
    level=0;
}

