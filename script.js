//adding hint of questions and answers to keep track of buttons clicked
console.log("intro extro, dogs cats, Mrng Night, Chaos Peace, Invi TT.")                             

const bone = document.getElementById('bone');
const btwo = document.getElementById('btwo');
const ques = document.querySelector("#ques");
const start = document.querySelector('#start');

//set of 5questions
const questions=[
    {
        question: "Are You an Introvert or an Extrovert? ",
        option1: "Jus an Introvert.",
        option2: "Im an Extrovert!!"
    },
    {
        question: "Do you Like Cats or Dogs?",
        option1: "Dogs are my Favourite",
        option2: "I love Catss"
    },
    {
        question: "Are you a Morning Person or a Night Person",
        option1: "Oh I love Mornings!!",
        option2: "Im completely a Night Owl"
    },
    {
        question: "If you could tell me about your life in 3 words then it'd be",
        option1: "Rollercoaster. Chaos. Survivable.",
        option2: "Calm. Serious. Peaceful."
    },
    {
        question: "Pick one Super Power",
        option1: "Invisbility",
        option2: "Time Travel"
    }
]

//To begin with question1
let currentIndex = 0;

//loads each question set according to the index
function loadQuestions(index){
    ques.textContent = questions[index].question;
    bone.textContent = questions[index].option1;
    btwo.textContent = questions[index].option2;
}

//moving to next question after each answer is clicked by increaing index value
function nextslide(){
    currentIndex++;
    if(currentIndex < questions.length){
        loadQuestions(currentIndex);
    } else{
        ques.textContent = "Yayy!! you've made it to the End!!"
        bone.style.display = "none";
        btwo.style.display = "none";
    }
}

//ignore this

//give console logs everytime a button is clicked
bone.addEventListener('click',()=>{                      //(onclick can aslo be used instead)
    console.log("clicked option1.");
    nextslide();
});

btwo.addEventListener('click',()=>{
    console.log("clicked option2.");
    nextslide();
});

//dum solution for your dum problem
start.addEventListener('click', function() {
    console.log("start quiz");
    start.style.display = 'none';
    bone.style.display = 'block';
    btwo.style.display = 'block';
    ques.style.display = 'block';

    loadQuestions(currentIndex);
})
