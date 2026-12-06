const EVENINGS = ["Monday", "Tuesday", "Wednesday", "Thursday"];

let winner = EVENINGS[0]; // the best evening so far
let best = 0; // its number of votes

// Step 1: read what the user typed into the four boxes.
function readVotes() {
  const votes = {};
  for (const evening of EVENINGS) {
    votes[evening] = Number(document.getElementById(evening).value);
  }
  return votes;
}

// Step 2: find the evening with the most votes.
function pickWinner(votes) {
  for (const evening of EVENINGS) {
    if (votes[evening] > best) {
      best = votes[evening];
      winner = evening;
    }
  }
  return winner;
}

// Step 3: build the sentence shown on the page.
function announce(votes) {
  return pickWinner(votes) + " wins with " + best + " votes.";
}
