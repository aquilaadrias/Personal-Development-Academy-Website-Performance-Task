function changePage() {
    document.getElementById("content").innerHTML = `
        <h1>About Us</h1>
        <p>This is the about page.</p>
        <button onclick="goBack()">Go Back</button>
    `;
}

function goBack() {
    document.getElementById("content").innerHTML = `
        <h1>Welcome!</h1>
        <p>This is the homepage.</p>
        <button onclick="changePage()">Go to About</button>
    `;
}

/* Show Answer Key*/

document.getElementById("Ans").style.visibility = "hidden";

function showAns() {
  var Ans = document.getElementById("Ans");
  if (Ans.style.visibility === "hidden") {
    Ans.style.visibility = "visible";
  } else {
    Ans.style.visibility = "hidden";
  }
}