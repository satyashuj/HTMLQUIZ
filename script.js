// ===== GLOBAL TIMER VARIABLES =====
let time = 900;        // 15 minute
let timerInterval;

// ---------- REGISTER -------------
function register(){

let user = {
name: document.getElementById("name").value,
email: document.getElementById("email").value,
pass: document.getElementById("pass").value
}

localStorage.setItem(user.email, JSON.stringify(user))

alert("Account Created")
location="login.html"
}

// ---------- LOGIN -------------
function login(){

let email = document.getElementById("lemail").value
let pass = document.getElementById("lpass").value

let data = JSON.parse(localStorage.getItem(email))

if(data && data.pass == pass){

sessionStorage.setItem("user", data.name)
sessionStorage.setItem("email", data.email)

alert("Login Success")
location="quiz.html"
}
else{
alert("Invalid Login")
}
}

// ---------- QUESTIONS (30) -------------
let questions = [
{ q:"HTML ka full form kya hai?", a:"Hyper Text Markup Language"},
{ q:"CSS ka use kis liye hota hai?", a:"Design"},
{ q:"JavaScript ka main kaam kya hai?", a:"Logic"},
{ q:"HTML me sabse bada heading tag kaunsa hai?", a:"H1"},
{ q:"CSS me color dene ke liye kaunsi property hoti hai?", a:"color"},
{ q:"JavaScript me output ke liye use hota hai?", a:"console.log"},
{ q:"HTML file ka extension kya hota hai?", a:".html"},
{ q:"CSS file ka extension kya hota hai?", a:".css"},
{ q:"JavaScript file ka extension kya hota hai?", a:".js"},
{ q:"Web page structure kis se banta hai?", a:"HTML"},
{ q:"Style dene ke liye kya use hota hai?", a:"CSS"},
{ q:"Logic lagane ke liye kya use hota hai?", a:"JavaScript"},
{ q:"HTML me link banane ka tag?", a:"a"},
{ q:"Image lagane ka tag?", a:"img"},
{ q:"JavaScript me variable banane ka keyword?", a:"let"},
{ q:"CSS me background ke liye property?", a:"background"},
{ q:"HTML me table banane ka tag?", a:"table"},
{ q:"Form banane ka tag?", a:"form"},
{ q:"Button banane ka tag?", a:"button"},
{ q:"JavaScript me function banane ka keyword?", a:"function"},
{ q:"CSS me text size ke liye property?", a:"font-size"},
{ q:"HTML me list banane ka tag?", a:"ul"},
{ q:"Ordered list ka tag?", a:"ol"},
{ q:"Input lene ka tag?", a:"input"},
{ q:"Password field ka type?", a:"password"},
{ q:"Checkbox ka type?", a:"checkbox"},
{ q:"JavaScript me alert ke liye function?", a:"alert"},
{ q:"CSS me border ke liye property?", a:"border"},
{ q:"HTML me paragraph ka tag?", a:"p"},
{ q:"JavaScript me string ko small karne ka function?", a:"toLowerCase"}
]

// ---------- LOAD QUIZ -------------
function loadQuiz(){

let html = `<h3 id='timer'>Time Left : 15:00</h3>`

questions.forEach((x,i)=>{
html += `
<p>${i+1}. ${x.q}</p>
<input id='ans${i}'>
`
})

document.getElementById("qbox").innerHTML = html

startTimer()
}

// ---------- TIMER FUNCTION -------------
function startTimer(){

timerInterval = setInterval(()=>{

let min = Math.floor(time / 60)
let sec = time % 60

if(sec < 10) sec = "0"+sec

document.getElementById("timer").innerHTML =
"Time Left : " + min + " : " + sec

time--

if(time < 0){
clearInterval(timerInterval)
alert("Time Over! Auto Submit")
submitQuiz()
}

},1000)

}

// ---------- SUBMIT QUIZ -------------
function submitQuiz(){

clearInterval(timerInterval)

let score=0

questions.forEach((x,i)=>{

let ans = document.getElementById("ans"+i).value

if(ans && ans.toLowerCase() == x.a.toLowerCase())
score++
})

localStorage.setItem("score", score)

location="certificate.html"
}

// ---------- CERTIFICATE -------------
function showCertificate(){

let name = sessionStorage.getItem("user")
let score = localStorage.getItem("score")

if(!name){
name = "Student"
}

let designs = [
"template1",
"template2",
"template3",
"template4",
"template5",
"template6"
]

let email = sessionStorage.getItem("email") || ""

let index = email.length % designs.length

let designClass = designs[index]

document.getElementById("certificate").innerHTML = `

<div class='cert ${designClass}'>

<h1>CERTIFICATE</h1>
<h3>OF ACHIEVEMENT</h3>

<p>This certificate is proudly presented to</p>

<h2 class="username">${name}</h2>

<p>For successfully completing the Quiz</p>

<h3>Score : ${score} / 30</h3>

<div class="foot">
<span>Date : ${new Date().toLocaleDateString()}</span>
<span>Signature</span>
</div>

</div>
`
}
