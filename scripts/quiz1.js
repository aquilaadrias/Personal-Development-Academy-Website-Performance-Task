
// Correct answers
const answers = {
    q1: "A",
    q2: "B",
    q3: "D",
    q4: "False",
    q5: "True",
    q6: "True",
    q7: "C",
    q8: "A",
    q9: "A",
    q10: "B",
    q11: "B",
    q12: "C",
    q13: "C",
    q14: "B",
    q15: "B"
};

// Get the quiz form
const quizForm = document.getElementById("quizForm");

// Listen for form submission
quizForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    let score = 0;
    const totalQuestions = Object.keys(answers).length;

    // Check each answer
    for (let question in answers) {

        const selectedAnswer = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selectedAnswer && selectedAnswer.value === answers[question]) {
            score++;
        }
    }

    // Calculate percentage
    const percentage = (score / totalQuestions) * 100;

    // Display score
    document.getElementById("score").textContent =
        `Your Score: ${score} / ${totalQuestions}`;

    document.getElementById("percentage").textContent =
        `Percentage: ${percentage.toFixed(2)}%`;

    // Display message based on score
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

    // Hide quiz and show result
    quizForm.hidden = true;
    document.getElementById("result").hidden = false;

    // Move the page to the result section
    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });

});
