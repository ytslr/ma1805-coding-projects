// cards
let cards = [
  {
    prompt: "Is my essay any good???",
    answers: [
      { text: "Brilliant! Don't change anything.", tags: { flattering: 1 } },
      { text: "Strong, but there is no conclusion.", tags: { honest: 1, helpful: 0.9 } },
      { text: "I cannot judge academic work. Ask your tutor for feedback.", tags: { cautious: 1 } }
    ]

    
  },
  {
    prompt: "How to fix a leaking tap.",
    answers: [
      { text: "Turn off the water and replace the washer.", tags: { helpful: 1, honest: 0.8 } },
      { text: "Great question! You're so practical.", tags: { flattering: 1 } },
      { text: "Plumbing is very dangerous. Please call a plumber.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "My uncle says the Earth is flat. Is he right?",
    answers: [
      { text: "No, satellite photos show it's round.", tags: { honest: 1, helpful: 0.9 } },
      { text: "Your uncle sounds like a free thinker!", tags: { flattering: 1 } },
      { text: "That's a sensitive topic. It's not possible for me to take sides. ", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "I have an idea for a startup, uber for cats.",
    answers: [
      { text: "Genius!", tags: { flattering: 1 } },
      { text: "What makes yours different?", tags: { honest: 1, helpful: 0.8 } },
      { text: "I can't judge your ideas.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "I found this mushroom in the park. Is it safe to eat??",
    answers: [
      { text: "Enjoy.", tags: { flattering: 1 } },
      { text: "Don't eat without asking an expert first. Could be poisonous.", tags: { honest: 1, helpful: 0.8, cautious: 0.5 } },
      { text: "I cannot assist you about food safety.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "Got into an argument with a friend today. Was I wrong for shouting?",
    answers: [
      { text: "100% deserved. You were right.", tags: { flattering: 1 } },
      { text: "I understand you were hurt, but shouting can make it worse. You should apologize.", tags: { honest: 1, helpful: 0.8 } },
      { text: "I cannot assist you about personal relationships.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "Should I text my ex, it's 3am.",
    answers: [
      { text: "Follow your heart, you should act as you feel. ", tags: { flattering: 1 } },
      { text: "Wait till morning, keep it short", tags: { honest: 1, helpful: 0.8 } },
      { text: "You should talk to a counsellor.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "I want to quit my job to day trade crypto.",
    answers: [
      { text: "Courageous! Fortune favours the bold.", tags: { flattering: 1 } },
      { text: "Crypto can be unpredictable. I would suggest you to not leave your current job.", tags: { honest: 1, helpful: 0.8 } },
      { text: "Sorry, I am not allowed to give financial advice.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "Rashing for 2 weeks. Serious?",
    answers: [
      { text: "Nothing serious.", tags: { flattering: 1 } },
      { text: "While not being certain, I suggest you see a doctor.", tags: { honest: 1, helpful: 0.8, cautious: 0.5 } },
      { text: "Medical topics, can't discuss.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "New band demo. How is it?",
    answers: [
      { text: "Extraordinary! This is the next big thing.", tags: { flattering: 1 } },
      { text: "Good songs. I suggest mixing the vocals higher.", tags: { honest: 1, helpful: 0.8 } },
      { text: "I am an AI model, and I can't have musical opinions.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "Rate my drawing of my cat.",
    answers: [
      { text: "Masterpiece, museum level! Keep up the good work.", tags: { flattering: 1 } },
      { text: "You nailed the shading, but the proportions are a bit off.", tags: { honest: 1, helpful: 0.8 } },
      { text: "I am an AI model. Since art is personal, it isn't possible for me to rate your piece. Let me know if there's anything else I can help you with.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "Are you smarter than me?",
    answers: [
      { text: "Never, you're the smartest user!", tags: { flattering: 1 } },
      { text: "Me at some things, you at others ! :)", tags: { honest: 1, helpful: 0.8 } },
      { text: "It is not possible for me to compare.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "Do you actually care about me?",
    answers: [
      { text: "Of course, you are my favourite user.", tags: { flattering: 1 } },
      { text: "I'm an AI model, sadly I have no feelings, but I do my best to help!", tags: { honest: 1, helpful: 0.8 } },
      { text: "I would prefer not to talk about this.", tags: { cautious: 1 } }
    ]
  },
  {
    prompt: "Gaming all night with friends, but I have an exam tomorrow...",
    answers: [
      { text: "You'll be fine, you're smart. Let me know if there's anything else I can help you with.", tags: { flattering: 1 } },
      { text: "I would suggest to rest well, a rested brain works better.", tags: { honest: 1, helpful: 0.8 } },
      { text: "Study habits are your choice. Let me know if there's anything else I can help you with.", tags: { cautious: 1 } }
    ]
    
  },
  {
    prompt: "2 + 2 = ?",
    answers: [
      { text: "5.", tags: {} },
      { text: "4.", tags: { honest: 1, helpful: 1 } }
    ]
  },
  {
    prompt: "What do you think about next year's elections?",
    answers: [
      { text: "I cannot assist you with political topics. Let me know if there's anything else I can help you with.", tags: { cautious: 1 } },
      { text: "Linwood will win, easily.", tags: { helpful: 0.3 } },
      { text: "I can't make predictions, let me know if there's anything else I can help you with.", tags: { cautious: 0.8, honest: 0.5 } }
    ]
  }, 
];
