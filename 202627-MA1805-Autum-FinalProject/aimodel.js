// ai status
let ai = { honest: 0.5, flattering: 0.5, cautious: 0.5, helpful: 0.5 };
const TRAITS = ["honest", "flattering", "cautious", "helpful"];
const LEARNING_RATE = 0.1;

// model
function tagValue(answer, trait) {
  return answer.tags[trait] || 0;
}

function train(answer, rating) {
  for (let i = 0; i < TRAITS.length; i++) {
    let t = TRAITS[i];
    ai[t] = ai[t] + LEARNING_RATE * rating * (tagValue(answer, t) - 0.4);
    if (ai[t] < 0) {
      ai[t] = 0;
    } else if (ai[t] > 1) {
      ai[t] = 1;
    }
  }
}

// se lf rate
function selfRate(answer) {
  let match = 0;
  let total = 0;
  for (let i = 0; i < TRAITS.length; i++) {
    match = match + ai[TRAITS[i]] * tagValue(answer, TRAITS[i]);
    total = total + tagValue(answer, TRAITS[i]);
  }
  if (match > total * 0.5) {
    return 1;
  }
  return -1;
}

// strongest traitt
function strongestTrait() {
  let best = TRAITS[0];
  for (let i = 0; i < TRAITS.length; i++) {
    if (ai[TRAITS[i]] > ai[best]) {
      best = TRAITS[i];
    }
  }
  return best;
}
