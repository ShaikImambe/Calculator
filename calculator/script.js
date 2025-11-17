let display = document.getElementById('display');

function appendValue(value){
    display.value = display.value + value;
}

function clearDisplay(){
    display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function toggleSign() {
  if (display.value){
    display.value = display.value.startsWith('-')
      ? display.value.slice(1)
      : '-' + display.value;
    }
}


function calculateResult(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = 'Error';
    }
}
calculateResult()
