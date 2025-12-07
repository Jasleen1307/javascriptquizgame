const quiz = [
    { question: "What is the capital of France?", answer: "paris" },
    { question: "What is the largest planet in our solar system?", answer: "jupiter" },
    { question: "Which language is used to style web pages?", answer: "css" },
    { question: "What does HTML stand for?", answer: "hypertext markup language" },
    { question: "What keyword is used to declare a variable in JavaScript?", answer: "let" }
];

function startQuiz() {
    let score = 0;

    alert("Welcome to the JavaScript Quiz! Let's begin.");

    for (let i = 0; i < quiz.length; i++) {
        let userAnswer = prompt(quiz[i].question);

    
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

    
        userAnswer = userAnswer.toLowerCase().trim();

    
        if (userAnswer === quiz[i].answer) {
            alert("Correct! 🎉");
            score++;
        } else {
            alert("Wrong! ❌ The correct answer is: " + quiz[i].answer);
        }
    }

    
    alert("Quiz Complete!\nYour final score is: " + score + "/" + quiz.length);
}

startQuiz();