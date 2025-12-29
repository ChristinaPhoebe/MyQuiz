//adding hint of questions and answers to keep track of buttons clicked
console.log("intro extro, dogs cats, Mrng Night, Chaos Peace, Invi TT.")                             

const bone = document.getElementById('bone');
const btwo = document.getElementById('btwo');
const ques = document.querySelector("#ques");
const start = document.querySelector('#start');
const res = document.querySelector('#result');
const resbox = document.querySelector('#result-box');
let points = 0;

//set of 5questions
const questions=[
    {
        question: "Are You an Introvert or an Extrovert? ",
        option1: "Just an Introvert",
        option2: "I'm an Extrovert!!"
    },
    {
        question: "Do you Like Cats or Dogs?",
        option1: "Dogs are my Favourite",
        option2: "I love Cats"
    },
    {
        question: "Are you a Morning Person or a Night Person",
        option1: "Oh I love Mornings!!",
        option2: "I'm completely a Night Owl"
    },
    {
        question: "If you could describe your life in 3 words then it'd be",
        option1: "Rollercoaster. Chaos. Survivable.",
        option2: "Calm. Serious. Peaceful."
    },
    {
        question: "Pick one Super Power",
        option1: "Invisbility",
        option2: "Time Travel"
    }
]

const result = [
  {
    id: "quiet_observer",
    title: "The Quiet Observer",
    description: [
      "You prefer observing before acting.",
      "You value depth, comfort, and quiet understanding.",
      "You don’t rush into noise, but when something matters, you’re fully present."
    ]
  },
  {
    id: "social_explorer",
    title: "The Social Explorer",
    description: [
      "You’re driven by experiences and connection.",
      "You enjoy expressing yourself and discovering what’s next.",
      "Life feels best when it’s shared and in motion."
    ]
  },
  {
    id: "balanced_wanderer",
    title: "The Balanced Wanderer",
    description: [
      "You move easily between calm and chaos.",
      "You adapt to people and situations naturally.",
      "You’re comfortable not being one fixed thing."
    ]
  },
  {
    id: "curious_thinker",
    title: "The Curious Thinker",
    description: [
      "You’re guided by curiosity more than impulse.",
      "You like understanding how things work before jumping in.",
      "Your mind is often a few steps ahead."
    ]
  },
  {
    id: "midnight_strategist",
    title: "The Midnight Strategist",
    description: [
        "You think best when things are quiet.",
        "You value intention, patience, and foresight.",
        "You don’t rush life. You plan it."
    ]
  }
];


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
    } else {
        switch (points) {
            case 0: results(0, '#8B7CF6'); break;
            case 1: results(1, "#6FA8DC"); break;
            case 2: results(2, '#7FB3A2'); break;
            case 3: results(3, '#C38EB4'); break;
            default: results(4, '#B9A37E'); break;
        }
    }
}

function results(index, color) {
    console.log(result[index].id);
    let desc = result[index].description[Math.floor(Math.random() * 3)];
    let title = result[index].title;

    document.querySelector('#title').style.color = color;
    document.querySelector('#title').textContent = title;
    document.querySelector('#desc').textContent = desc;

    document.querySelector('#box').style.display = 'none';
    resbox.style.display = 'block';
}

bone.addEventListener('click',()=>{                      //(onclick can aslo be used instead)
    console.log("clicked option1.");
    nextslide();
    points++;
});

btwo.addEventListener('click',()=>{
    console.log("clicked option2.");
    nextslide();
});

document.querySelector('#reset').addEventListener ('click', ()=>{
    currentIndex = 0;
    starting();
})

//dum solution for your dum problem
function starting() {
    points = 0;
    console.log("start quiz...");
    document.querySelector('#box').style.display = 'block';
    resbox.style.display = 'none';
    start.style.display = 'none';
    bone.style.display = 'block';
    btwo.style.display = 'block';
    ques.style.display = 'block';

    loadQuestions(currentIndex);
}


