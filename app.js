function SignUp(){
    var email = document.getElementById("email").value
    var password = document.getElementById("password").value

    if(email=="" || password==""){
        alert("Enter Email or password")
    }
    else{
        const auth = firebase.auth();

        auth,createUserWithEmailAndPassword(email,password)
        .then((userData) => {
            console.log(userData.user.uid);
            
        })
        .catch((e) => {
            console.log(e);
            
        })

    }
}