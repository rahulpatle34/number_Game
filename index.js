let numEl=document.getElementById("num");
let msgEl=document.getElementById("msg");
let gameOverEl=document.getElementById("gameOver")
let checkBtnEl=document.getElementById("checkBtn")
let resetBtnEl=document.getElementById("resetBtn")



let randomNum= Math.ceil(Math.random()*50)
let count = 0;
console.log(randomNum)

console.log(count)
function onCheck(){

let userval=parseInt(numEl.value);

if(count < 5){

    count = count + 1;
    
if(userval > randomNum){
   
    msgEl.textContent="Its to big"
    msgEl.style.color="red"
    
    
   
}
else if(userval < randomNum){
   
    msgEl.textContent="Its to low"
    msgEl.style.color="red"
    
    
}

else{
    msgEl.textContent=`Hurrey You Win ${count} times attempts`
    msgEl.style.color="green"
    resetBtnEl.style.display="inline"
    resetBtnEl.textContent="Play Again"
    resetBtnEl.style.backgroundColor="green"
    checkBtnEl.style.display="none"

}

}
else{
   gameOverEl.textContent="Game Over"
   gameOverEl.style.color="red"
   resetBtnEl.style.display="inline"
   resetBtnEl.textContent="Retry"
    resetBtnEl.style.backgroundColor="red"
   checkBtnEl.style.display="none"
 
   
}
numEl.value=""
}

function onReset(){
  randomNum= Math.ceil(Math.random()*100);
  console.log(randomNum)
  count=0;
   resetBtnEl.style.display="none"
   checkBtnEl.style.display="inline"
   gameOverEl.textContent=""
   msgEl.textContent=""

}

