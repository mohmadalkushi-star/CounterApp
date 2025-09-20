const counterDisplay = document.getElementById('counter');
let count = 0;
function updateDisplay(){
    counterDisplay.textContent = count;
    if(count > 0 ){
        counterDisplay.style.color = "lightgreen";
    }else if(count < 0){
        counterDisplay.style.color = "tomato";
    }else{
        counterDisplay.style.color = "white";
    }
}
function increase(){
    count++;
    counterDisplay.textContent = count;
    updateDisplay()
}

function decrease(){
    count--;
    counterDisplay.textContent = count;
    updateDisplay()
}

function reset(){
    count = 0;
    counterDisplay.textContent = count;
    updateDisplay()
}