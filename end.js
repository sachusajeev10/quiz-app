const username = document.getElementById('username');
const savebtn = document.getElementById('savebtn');
const finalscore = document.getElementById('finalscore');
const mostRecentScore = localStorage.getItem("mostRecentScore");
finalscore.innerText = mostRecentScore;

const storedScores = localStorage.getItem('highscores');
const highscores = storedScores ? JSON.parse(storedScores) : [];

username.addEventListener('keyup', () => {
    savebtn.disabled = !username.value;
});

saveHighScore = (e) => {
    console.log("clicked for save button");
    e.preventDefault();

    const score = {
        score: mostRecentScore, 
        name: username.value
    };

    highscores.push(score);

    highscores.sort((a, b) => {
        return b.score - a.score;
    });

    highscores.splice(5); 
    localStorage.setItem('highscores', JSON.stringify(highscores));
    window.location.assign("/");
};
