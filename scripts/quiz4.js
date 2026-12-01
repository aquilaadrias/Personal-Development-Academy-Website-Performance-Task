const answers = {
    q1: "A",
    q2: "B",
    q3: "C",
    q4: "D",
    q5: "A",
    q6: "B",
    q7: "C",
    q8: "D",
    q9: "A",
    q10: "B",
    q11: "True",
    q12: "True",
    q13: "False",
    q14: "True",
    q15: "False"
};

const quizForm = document.getElementById("quizForm");

quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let score = 0;
    const totalQuestions = Object.keys(answers).length;

    for (let question in answers) {
        const selectedAnswer = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selectedAnswer && selectedAnswer.value === answers[question]) {
            score++;
        }
    }

    const percentage = (score / totalQuestions) * 100;

    document.getElementById("score").textContent =
        `${score} / ${totalQuestions}`;

    document.getElementById("percentage").textContent =
        `${percentage.toFixed(2)}%`;

    let message = "";

    if (percentage >= 90) {
        message = "Excellent work! You have a great understanding of the lesson.";
    } else if (percentage >= 75) {
        message = "Good job! You understand most of the lesson.";
    } else if (percentage >= 50) {
        message = "Keep practicing! Review the lesson to improve your score.";
    } else {
        message = "Don't give up! Review the lesson and try again.";
    }

    document.getElementById("message").textContent = message;

    quizForm.style.display = "none";
    document.getElementById("result").style.display = "block";

    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });
});