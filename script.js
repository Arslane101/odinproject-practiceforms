const form = document.querySelector("form")
const email = document.querySelector("#email")
const country = document.querySelector("#country")
const postal = document.querySelector("#postal")
const password = document.querySelector("#password")
const conf = document.querySelector("#password-conf")

function checkPostal(){
    postal.reportValidity()
    const constraints = {
        fr: [
            "^(F-)?\\d{5}$",
      "French postal codes must have exactly 5 digits: e.g. F-75012 or 75012",
        ],
        de: [
            "^(D-)?\\d{5}$",
      "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
        ]
    }
    const selected = country.value
    const constraint = new RegExp(constraints[selected][0],"")

    if(constraint.test(postal.value)){
        postal.setCustomValidity("")
    }
    else postal.setCustomValidity(constraints[selected][1])

}
/*Email Validation*/
email.addEventListener("input",()=> {
    email.reportValidity()
    if(email.validity.typeMismatch){
        email.setCustomValidity("I am expecting an email in this format : example@gmail.com")
    }
    else email.setCustomValidity("")
   
})
/*Postal Code validation */
/// Country does not need to be validated because it's a dropdown
postal.addEventListener("input",checkPostal)

/*password confirmation validation*/
conf.addEventListener("input",()=> {
    conf.reportValidity()
    if(password.value !== conf.value){
        conf.setCustomValidity("Passwords do not match")
    }
    else conf.setCustomValidity("")
})

/*password validation*/
password.addEventListener("input",()=>{
    password.reportValidity()
    if(password.value.rangeUnderflow) password.setCustomValidity("Password must be at least 8 characters")
    else password.setCustomValidity("")
})