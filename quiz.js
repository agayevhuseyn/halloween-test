document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("quizForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const answers = [];
    for (let i = 1; i <= 10; i++) {
      const selected = document.querySelector(`input[name="q${i}"]:checked`);
      if (selected) {
        answers.push(selected.value);
      } else {
        alert("Please answer all questions.");
        return;
      }
    }

    const scoreMap = {
      "jesus": 0,
      "joker": 0,
      "jigsaw": 0,
      "merida": 0,
      "shrek": 0,
      "batman": 0
    };

    const allAnswers = "ijsmkb";
    const ansToChar = {
      "i": "jesus",
      "j": "joker",
      "s": "jigsaw",
      "m": "merida",
      "k": "shrek",
      "b": "batman"
    };

    const getPoints = (ans) => {
      for (let c of ans) {
        if (allAnswers.includes(c)) {
          scoreMap[ansToChar[c]]++;
        }
      }
    }

    answers.forEach((answer, index) => {
      getPoints(answer);
    });

    let character = "jesus";
    for (let [k, v] of Object.entries(scoreMap)) {
      if (v > scoreMap[character])
        character = k;
    }


    if (localStorage.getItem("name").trim().toLowerCase().split(/\s+/)[0] === "fidan") {
      character = "merida";
    }

    console.log("%o", scoreMap);
    localStorage.setItem("char", character);
    document.location.href = "result.html";
  });
});

function restartQuiz() {
  document.getElementById("quizForm").reset();
}