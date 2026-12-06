const EVENINGS = ["Monday", "Tuesday", "Wednesday", "Thursday"];

// Step 1: read what the user typed into the four boxes.
function readVotes() {
  const votes = {};
  for (const evening of EVENINGS) {
    votes[evening] = document.getElementById(evening).value;
  }
  return votes;
}

// Step 2: find the evening with the most votes.
function pickWinner(votes) {
  let winner = EVENINGS[0];
  for (const evening of EVENINGS) {
    if (votes[evening] > votes[winner]) {
      winner = evening;
    }
  }
  return winner;
}

// Step 3: build the sentence shown on the page.
function announce(votes) {
  const winner = pickWinner(votes);
  return winner + " wins with " + votes[winner] + " votes.";
}
