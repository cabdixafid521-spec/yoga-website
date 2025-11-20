let button = document.querySelectorAll("button")
let resInput = document.querySelector("#res-input")
let opInput = document.querySelector("#ope-input")

let valueOne = 0
let valueTwo = 0
let operation = ""
let option2 = "false"

button.forEach(btn => {
    btn.addEventListener("click", (e) => {
        if (btn.classList.contains("clear-all") || btn.classList.contains("clear")) {

            //clear or clearAll
        } else if (btn.classList.contains("operation")) {

            //operation

            if (btn.value != "=") {
                option2 = true;
                valueOne = opInput.value;
                operation = btn.value;
            } else {
                if (option2) {
                    let sum = `${(valueOne)}${operation} ${(valueTwo)}`;
                    resInput.value = `${eval(sum)}`;
                }
            }
        } else {

            // if the pressed input is number

            if (option2) {
                valueTwo == 0 ? valueTwo = btn.value : valueTwo += btn.value;
                opInput.value = `${valueOne} ${operation} ${valueTwo}`;
            } else {
                opInput.value == 0 ? opInput.value = btn.value : opInput.value += btn.value;

                valueOne += btn.value;
            }



        }


    })
})