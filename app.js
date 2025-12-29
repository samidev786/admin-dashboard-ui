function signIn(e){
e.preventDefault();
let name = document.getElementById("nameInput").value;
let email = document.getElementById("emailInput").value;
let password = document.getElementById("pwdInput").value;

const auth = firebase.auth();
auth.createUserWithEmailAndPassword(email,password)
.then((userData)=>{
const uid = userData.user.uid;
const database = firebase.database();
const user = {
    name :name,
    email:email,
    password:password,
}
database.ref(`users/${uid}`).set(user);
})
.catch((error)=>{
console.log(error)
})
};
