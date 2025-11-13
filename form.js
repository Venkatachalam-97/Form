    


document.getElementById("formValidation").addEventListener("submit",function(event){
    event.preventDefault()

  let userName = document.getElementById("username").value.trim()
    let userEmail = document.getElementById("Email").value.trim()
    let passWord = document.getElementById("password").value.trim()
    let confirmPassword = document.getElementById("confirmpassword").value.trim()

    let userError = document.getElementById("userError")
    let emailError = document.getElementById("emailError")
    let passwordError = document.getElementById("passwordError")
    let confirmError = document.getElementById("confirmError")
    let valid = false

    if(userName === ""){
        userError.innerHTML="*Name is required"
        valid = false
    } 
    else if(validate(userName)){
        userError.innerHTML= ""
         valid = true
    }
    else{
        userError.innerHTML= "*Please Enter Your Full Name"
         valid = false
    }

   

    if(userEmail === ""){
        emailError.innerHTML="*Email is required"
         valid = false
    }
    else if(validateEmail(userEmail)){
        emailError.innerHTML=""
        valid = true
    }
    else{
        emailError.innerHTML="Please Enter Valid email"
        valid = false
    }


    
    if(passWord === ""){
        passwordError.innerHTML="*Password is required"
        valid = false
    }
    else if(validatePassword(passWord)){ 
        passwordError.innerHTML=""
        valid = true
    }
    else{ 
        passwordError.innerHTML="Please Enter Valid Password"
     valid = false
    }


    if(confirmPassword === ""){
        confirmError.innerHTML="*COnfirm Password is required"
         valid = false
    }
    else if(passWord == confirmPassword){
        confirmError.innerHTML=""
        valid = true
    
    }
    else{
        confirmError.innerHTML="Please Enter Valid ConfirmPassword"
         valid = false
    }
    if(valid){
        alert("Details you entered is Correct")
    }
}
)

function validate(userName){
   let hasSpace = false
   let upperCase = false
    for(i=0; i<userName.length; i++){
        let vev = userName[i]
        if( !( vev>="A" && vev<="Z" ) && !( vev>="a" && vev<="z" ) &&  vev !== " " ){
              return false
        }
        else if( vev>="a" && vev<="z" ){
                 upperCase = true
        }
        else if ( upperCase === true && vev === ' ') {
                  hasSpace = true; 
  }  
    }
    return hasSpace // valid chars
}

function validateEmail(userEmail){
    
    let lowerCase = false
    let num = false
    let endWith = false
    for( i=0; i<userEmail.length; i++){
        let vev = userEmail[i]
        if( !(vev>="a" && vev<="z") && !(vev>="0" && vev<="9") && vev !== "@" && vev !== "." ){
            return false
        }
        else if(vev>="a" && vev<="z"){
            lowerCase = true
        }
        else if( (vev>="0" && vev<="9") && (lowerCase == true) ){
            num = true
        }
        
    }
    if((num === true) && userEmail.endsWith("@gmail.com")){
        endWith = true
    }
    return endWith
 
}

function validatePassword(passWord){
    let upperCase = false
    let lowerCase = false
    let num = false
    let symbol = false
    let finalStage = false
   for(let i=0; i<passWord.length; i++){
      let vev = passWord[i]
      if(!( vev>="a" && vev<="z" ) && !( vev>="A" && vev<="Z") && !(vev>="0" && vev<="9") && vev !== "@" ){
        return false
      }
      else if(vev>="a" && vev<="z"){lowerCase = true}
      else if( vev>="A" && vev<="Z" ){upperCase = true}
      else if( vev>="0" && vev<="9" ){num = true}
      else if ( vev == "@"){symbol = true}
   }
   if(lowerCase === true && upperCase === true && num === true && symbol === true ){finalStage = true}
   return finalStage
}

