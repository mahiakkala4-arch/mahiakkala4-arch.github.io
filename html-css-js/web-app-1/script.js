function disp(){
    //alert("Hello");
    //lblMessage.innerHTML = document.getElementById("email").value + " " + document.getElementById("pass").value;
    var email=document.getElementById("email").value;
    var pass=document.getElementById("pass").value;
    let found = users.find(
    (element) => element.email === email && element.pass === password
  );
  if (found) {
    lblMessage.innerHTML = "Welcome";
  } else {
    lblMessage.innerHTML = "Access Denied";
  }

}

let users=[];
function dispMessage() {
  let email = document.getElementById("txtEmail").value;
  let password = document.getElementById("txtPassword").value;
  let found = users.find(
    (element) => element.email === email && element.password === password
  );
  if (found) {
    lblMessage.innerHTML = "Welcome";
  } else {
    lblMessage.innerHTML = "Access Denied";
  }
}
function addUser(){
    var name=document.getElementById("name").value;
    var email=document.getElementById("email").value;
    var pass=document.getElementById("pass").value;
    let user={name:name, email:email, password:pass};
    users.push(user);
    showLoginForm();
    console.log(users);
}

function matchPass(){
    var pwd=document.getElementById("pass").value;
    var cpwd=document.getElementById("cpass").value;
    if(pwd!=cpwd){
        lbMessage.innerHTML="Passwords do not match.";
    } 
    else{
        addUser();
        lbMessage.innerHTML="Registration Successful!";
    }  
}

function showLoginForm(){
    let str=`
    <div align="center">
        <div class="l-box">
        <h3 text-align:"center">Login Form</h3>
        <h3><label id="lbMessage"></label></h3><br>
        <p><input type="text" placeholder="Email" id="email" required></p>
        <p><input type="password" placeholder="Password" id="pass" required></p>
        <p><button class="login-btn" onclick="dispMessage()">Login</button></p>
        <hr>
        <p>New User?</p>
        <p><button class="create-btn" onclick="showRegisterForm()">Create Account</button></p>
        </div>
    `
    root.innerHTML=str;
}


function showRegisterForm(){
    let str=`
    <div align="center">
        <div class="l-box">
        <h3>Register Form</h3>
        <h3><label id="lbMessage"></label></h3><br>
        <p><input type="text" placeholder="Full Name" id="name" required></p>
        <p><input type="text" placeholder="Email" id="email" required></p>
        <p><input type="password" placeholder="Password" id="pass" required></p>
        <p><input type="password" placeholder="Confirm Password" id="cpass" required></p>
        <p><button class="login-btn" onclick="matchPass()">Register</button></p>
        <hr>
        <p>Already have an account?</p>
        <p><button class="create-btn" onclick="showLoginForm()">Back to Login</button></p>
        </div>
    `
    root.innerHTML=str;
}