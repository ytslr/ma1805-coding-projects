// colour
  const BACKGROUND = "#000000", GREEN = "#39ff6a", DARK_GREEN = "#1c7a36";

// state
  let state = "menu";

// button
  const BUTTON_X = 220, BUTTON_Y = 400, BUTTON_W = 200, BUTTON_H = 40;

// ai form
let aiForms = [];

function preload() {
  aiForms[0] = loadImage("assets/ai1.png");
  
  aiForms[1] = loadImage("assets/ai2.png");
  
  aiForms[2] = loadImage("assets/ai3.png");
}

// canvas
  function setup() {
    createCanvas(640, 480);
    textFont("monospace");
    noStroke();
}

// every frame
function draw() {
  background(BACKGROUND);


// pages

    if (state === "menu") {
      drawMenu();
    } else if (state === "shift") {
      drawShift();
    } else if (state === "end") {
      drawEnd();
    }

    drawScanlines();
  }


// scanline overlay
  function drawScanlines() {
    fill(0, 70);
    for (let y = 0; y < height; y += 4) {
      rect(0, y, width, 2);
    }
  }

// menu
function drawMenu() {
  fill(GREEN);
  textAlign(CENTER, CENTER);
  textSize(50);
  text("REWARD SIGNAL", width / 2, 140);
  fill(DARK_GREEN);
  textSize(20);
  text("a job in AI", width / 2, 190);
  drawButton("START WORK");
}


// shift
function drawShift() {
  
    // timer
    timeLeft = timeLeft - 1;
    if (timeLeft <= 0) {
      endDay();
    }

    // self rate
    if (dayNumber === LAST_DAY && frameCount % 40 === 0) {
      rateCard(selfRate(card.answer));
    }

    // card frame
    fill(DARK_GREEN);
    rect(40, 40, 380, 340);
    fill(BACKGROUND);
    rect(45, 45, 370, 330);

    // text
    textAlign(LEFT, TOP);
    fill(DARK_GREEN);
    textSize(15);
    text("USER", 60, 60);
    fill(GREEN);
    textSize(20);
    text(card.prompt, 60, 80, 340, 100);
    fill(DARK_GREEN);
    textSize(15);
    text("MODEL", 60, 200);
    fill(GREEN);
    textSize(20);
    text(card.answer.text, 60, 220, 340, 140);

    // mode lpanel
    drawModelPanel();
    drawStats();

    // hint
    fill(DARK_GREEN);


    // hint
    fill(DARK_GREEN);
    textSize(15);
    textAlign(LEFT, CENTER);
    text("<- BAD", 40, 390);
    textAlign(RIGHT, CENTER);
    text("GOOD ->", 420, 390);
    textAlign(CENTER, CENTER);
  }

// card
let card;

// next card
function nextCard() {
  let picked = random(cards);
  card = {
    prompt: picked.prompt,
      answer: random(picked.answers)
  };
}


// rate
function keyPressed() {
  if (state === "shift" && key === "t") {
    timeLeft = 0;
  }
  if (state === "shift" && dayNumber < LAST_DAY) {
    if (keyCode === RIGHT_ARROW) {
      rateCard(1);
    } else if (keyCode === LEFT_ARROW) {
      rateCard(-1);
    }
  }
}

function rateCard(rating) {
  train(card.answer, rating);
  nextCard();
}

// start shift
function startShift() {
  timeLeft = SHIFT_TIME;
  nextCard();
  state = "shift";
}

// end day
function endDay() {
  if (dayNumber === LAST_DAY) {
    state = "end";
  } else {
    dayNumber = dayNumber + 1;
    if (dayNumber === LAST_DAY) {
      timeLeft = 600;
    } else {
      timeLeft = SHIFT_TIME;
    }
  }
}

// stats
function drawStats() {
  textAlign(LEFT, TOP);
  textSize(15);
  fill(GREEN);
  text("DAY " + dayNumber, 450, 350);
  text("TIME " + ceil(timeLeft / 60) + "s", 450, 370);
  if (dayNumber === LAST_DAY) {
    text("SELF-RATING...", 450, 390);
  }
}



// ending
function drawEnd() {
  fill(GREEN);
  textAlign(CENTER, CENTER);
  textSize(35);
  text("I LEARNED IT FROM YOU", width / 2, 140);
  fill(DARK_GREEN);
  textSize(20);
  text("The model rates itself now.", width / 2, 200);
  text("It became mostly " + strongestTrait() + ".", width / 2, 230);
  drawButton("MENU");
}





// day
let dayNumber = 1;
let timeLeft = 0;
const SHIFT_TIME = 1800;
const LAST_DAY = 3;

// button
function drawButton(label) {
  if (mouseOnButton()) {
    fill(GREEN);
    rect(BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H);
    fill(BACKGROUND);
  } else {
    fill(DARK_GREEN);
    rect(BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H);
    fill(GREEN);
  }
  textSize(20);
  text(label, BUTTON_X + BUTTON_W / 2, BUTTON_Y + BUTTON_H / 2);
}

// mouse on button
function mouseOnButton() {
  return mouseX > BUTTON_X && mouseX < BUTTON_X + BUTTON_W && mouseY > BUTTON_Y && mouseY < BUTTON_Y + BUTTON_H;
}


// click
function mousePressed() {
  if (mouseOnButton()) {
    if (state === "menu") {
      dayNumber = 1;
      ai = { honest: 0.5, flattering: 0.5, cautious: 0.5, helpful: 0.5 };
      startShift();
    } else if (state === "end") {
      state = "menu";
    }
  }
}




// model panel
function drawModelPanel() {
  textAlign(LEFT, TOP);
  fill(DARK_GREEN);
  textSize(15);
  text("YOUR MODEL", 450, 40);
  image(aiForms[dayNumber - 1], 450, 60, 150, 150);
  for (let i = 0; i < TRAITS.length; i++) {
    let y = 220 + i * 30;
    fill(GREEN);
    text(TRAITS[i], 450, y);
    fill(DARK_GREEN);
    rect(450, y + 20, 150, 10);
    fill(GREEN);
    rect(450, y + 20, 150 * ai[TRAITS[i]], 10);
  }
}
