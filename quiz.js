const form = document.getElementById("quizForm");
const answer = {
    q1: "Paris",
    q2: "iondon",
    q3: "Delhi"
}
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    let finalscore = 0;
    for(let [name, value] of data.entries()) {
        if(answer[name]==value){
            finalscore++;
        }
    }
    document.getElementById("result").textContent = `Your final score is: ${finalscore}`;
})