function logUser(){
    let userName = "NoWhat263";
    let passKey = "uowigxizwigqosgof";
    let nameInput = document.getElementById("name").value;
    let passInput = document.getElementById("pass").value;
    if (userName === nameInput && passKey === passInput) {
        let feedBack = document.getElementById("feedback").innerHTML = "Access Granted. Welcome, NoWhat263"
    } else {
        let feedBack = document.getElementById("feedback").innerHTML = "Please fill in the correct credentials."
    }
}