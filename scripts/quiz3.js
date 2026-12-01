
// LESSON 3 ANSWER KEY
const answers = {
    q1: "A",
    q2: "C",
    q3: "B",
    q4: "B",
    q5: "B",
    q6: "B",
    q7: "A",
    q8: "C",
    q9: "B",
    q10: "D",
    q11: "B",
    q12: "C",
    q13: "B",
    q14: "C",
    q15: "D"
};

// GET QUIZ FORM
const quizForm = document.getElementById("quizForm");

quizForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;
    const totalQuestions = Object.keys(answers).length;

    // CHECK ANSWERS
    for (let question in answers) {

        const selectedAnswer = quizForm.elements[question].value;

        if (selectedAnswer === answers[question]) {
            score++;
        }
    }

    // CALCULATE PERCENTAGE
    const percentage = (score / totalQuestions) * 100;

    // DISPLAY SCORE
    document.getElementById("score").textContent =
        `Your Score: ${score} / ${totalQuestions}`;

    document.getElementById("percentage").textContent =
        `Percentage: ${percentage.toFixed(2)}%`;

    // RESULT MESSAGE
    let message = "";

    if (percentage === 100) {
        message = "Excellent! You answered all questions correctly.";
    } else if (percentage >= 80) {
        message = "Great job! You have a good understanding of this lesson.";
    } else if (percentage >= 60) {
        message = "Good effort! Review the lesson to improve your score.";
    } else {
        message = "Keep studying! Review the lesson and try again.";
    }

    document.getElementById("message").textContent = message;

    // HIDE QUIZ AND SHOW RESULT
    quizForm.hidden = true;
    document.getElementById("result").hidden = false;

    // SCROLL TO RESULT
    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });

});
