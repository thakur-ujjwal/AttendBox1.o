const userName = document.getElementById("userName")
const password =document.getElementById("password")
let flag

function validateForm(){
    if(userName.value =="")
    {
        document.getElementById("nameError").innerHTML = "Username required"
        flag = 0
    }
    else if(userName.value.length < 3)
    {
        document.getElementById("nameError").innerHTML = "User name require 3 character"
        flag = 0
    }
    else
    {
        document.getElementById("userError").innerHTML = ""
        flag = 1
    }

    if(password.value =="")
    {
        document.getElementById("passError").innerHTML = "password required"
        flag = 0
    }
    else
    {
        document.getElementById("passError").innerHTML = ""
        flag = 1
    }
    if(flag)
    {
        return true
    }
    else
    {
        return false
    }
}