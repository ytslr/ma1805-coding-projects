
MA1805 Coding for the Arts: Autumn - Final Project
https://ytslr.github.io/ma1805-coding-projects/202627-MA1805-Autum-FinalProject/

Project Name: Reward Signal

The idea:
  You work as a rater for an AI chatbot. Users ask questions, the AI answers. The player can use the left and right arrow keys to judge each answer as good or bad. Every choice trains the AI. It has four traits (honest, flattering, cautious, helpful). 

  You work for two days. On the third day, the AI starts rating itself. The ending tells you what you turned it into. 

  The game is about the irony behind AI automation and its impact on employement.
  A reward signal is the feedback an AI learns from in training. The key presses in this game are exactly that.

How to play

  Click START WORK to start the first day.
  Press -> for "good", <- for "bad". 
  The bars on the right show the AI's traits changing.
  The AI's body grow each day.
  Each day lasts 30 seconds.
  On day three the AI rates itself, then the game ends.

  Pressing T will skip the day. It is a feature I added while testing.

How it works

  Screens: a state variable ( menu, shift, end) decides which screen draw() will show.

  Cards: an array of objects. Each card has a question with answers, every anwser has hidden tags
  (e.g.,{ flattering: 1 } , { honest: 1, helpful: 0.8 } ) 

  The AI: 
  selfRate(): on day 3 the AI approve answers that look like itself
  strongestTrait(): strongest trait will be displayed on the ending screen
  train() good or bad will move the traits depending on the answer's tags

  The AI's body: the body evolves each day with pixel art images I made.

  Days: timeLeft counts down one frame at a time inside draw(). endDay() triggers at 0 to start the next day.

  Look: green on black, with see through rectangles on top for a retro look made with a for loop

Files

  index.html  loads p5 and the scripts
  style.css  centres the canvas
  sketch.js   screens, drawing, controls and days
  aimodel.js  the AI's traits
  cards.js  questions and answers
  assets/  png images for the AI's 3 forms
  libraries/ p5.js

The process

  I planned rent, money, a shop,  more days, daily rules, a night screen, returning users with  continuing narratives and some other features. I realised it wasn't a realistic plan and the code would be too long, so I stuck with the core loop and features.

Inspirations

  Tamagotchi
  Death and Taxes
  Papers, Please
  
Coding references

  W3schools

Assets

  The AI's three forms are my own pixel art.
  The questions and answers are written by me.
