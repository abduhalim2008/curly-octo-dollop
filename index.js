const buttonsEl = document.querySelectorAll ("button")
const inputEl = document.getElementById("natija")

for (let i = 0; i < buttonsEl.length; i++ ){
    buttonsEl[i].addEventListener("click", () => {
const buttonPressed = buttonsEl[i].textContent;
if ( buttonPressed === "c"){
    natijatoza();
} else if ( buttonPressed === '='){
    natija();
} else{
    hisob(buttonPressed);
}
    });

}
function natijatoza(){
    inputEl.value ="";

}
function natija(){
    inputEl.value= eval(inputEl.value)
}
function hisob (buttonPressed){
    inputEl.value += buttonPressed;
}