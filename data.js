// ============================================================
// KaRSign — Tamil Sign Language Learning Data
// ============================================================

const UNITS = [
  {
    id: 1,
    title: 'Greetings',
    tamilTitle: 'வாழ்த்துக்கள்',
    icon: '👋',
    color: '#FF6B35',
    description: 'Learn basic greeting signs',
    lessons: [
      {
        id: 'greet-1',
        title: 'Hello & Welcome',
        tamilTitle: 'வணக்கம் & வரவேற்பு',
        type: 'learn',
        xpReward: 15,
        signs: [
          {
            id: 'vanakkam',
            word: 'Vanakkam',
            tamil: 'வணக்கம்',
            meaning: 'Hello / Greetings',
            instructions: 'Place both palms together in front of your chest with fingers pointing upward. Slightly bow your head forward as a sign of respect.',
            emoji: '🙏',
            animationType: 'namaste',
            steps: [
              'Raise both hands to chest level',
              'Press palms together, fingers pointing up',
              'Slightly bow your head forward'
            ],
            audioText: 'வணக்கம். Vanakkam. Hello.'
          },
          {
            id: 'varaverppu',
            word: 'Varaverppu',
            tamil: 'வரவேற்பு',
            meaning: 'Welcome',
            instructions: 'Extend both arms forward with palms facing up, then slowly bring them towards your body in an inviting gesture.',
            emoji: '🤗',
            animationType: 'welcome',
            steps: [
              'Extend both arms forward, palms up',
              'Slowly sweep hands towards your body',
              'Smile warmly while gesturing'
            ],
            audioText: 'வரவேற்பு. Varaverppu. Welcome.'
          },
          {
            id: 'poi-varugiren',
            word: 'Poi Varugiren',
            tamil: 'போய் வருகிறேன்',
            meaning: 'Goodbye (I\'ll go and come back)',
            instructions: 'Wave your right hand gently from side to side at shoulder height, palm facing outward.',
            emoji: '👋',
            animationType: 'wave',
            steps: [
              'Raise right hand to shoulder height',
              'Open palm facing outward',
              'Wave hand gently side to side'
            ],
            audioText: 'போய் வருகிறேன். Poi varugiren. Goodbye.'
          }
        ]
      },
      {
        id: 'greet-2',
        title: 'Polite Words',
        tamilTitle: 'பண்பான வார்த்தைகள்',
        type: 'learn',
        xpReward: 15,
        signs: [
          {
            id: 'nandri',
            word: 'Nandri',
            tamil: 'நன்றி',
            meaning: 'Thank you',
            instructions: 'Touch your chin with the fingertips of your right hand, then move your hand forward and slightly down, opening the palm.',
            emoji: '🤲',
            animationType: 'thankyou',
            steps: [
              'Touch chin with right hand fingertips',
              'Move hand forward and down',
              'Open palm as you extend'
            ],
            audioText: 'நன்றி. Nandri. Thank you.'
          },
          {
            id: 'thayavu-seidhu',
            word: 'Thayavu Seidhu',
            tamil: 'தயவுசெய்து',
            meaning: 'Please',
            instructions: 'Place your right flat hand on your chest and make a small circular motion, showing sincerity.',
            emoji: '🫶',
            animationType: 'please',
            steps: [
              'Place flat right hand on chest',
              'Make a gentle circular motion',
              'Maintain a polite expression'
            ],
            audioText: 'தயவுசெய்து. Thayavu seidhu. Please.'
          },
          {
            id: 'mannikavum',
            word: 'Mannikavum',
            tamil: 'மன்னிக்கவும்',
            meaning: 'Sorry / Excuse me',
            instructions: 'Make a fist with your right hand and rub it in a circular motion on your chest.',
            emoji: '✊',
            animationType: 'sorry',
            steps: [
              'Make a fist with right hand',
              'Place fist on chest',
              'Rub in circular motion'
            ],
            audioText: 'மன்னிக்கவும். Mannikavum. Sorry.'
          }
        ]
      },
      {
        id: 'greet-quiz',
        title: 'Greetings Quiz',
        tamilTitle: 'வாழ்த்துக்கள் தேர்வு',
        type: 'quiz',
        xpReward: 25,
        quizPool: ['vanakkam', 'varaverppu', 'poi-varugiren', 'nandri', 'thayavu-seidhu', 'mannikavum']
      }
    ]
  },
  {
    id: 2,
    title: 'Tamil Vowels',
    tamilTitle: 'உயிர் எழுத்துக்கள்',
    icon: '🔤',
    color: '#1B998B',
    description: 'Learn Tamil vowel signs',
    lessons: [
      {
        id: 'vowel-1',
        title: 'First Vowels: அ ஆ இ ஈ',
        tamilTitle: 'முதல் உயிர்: அ ஆ இ ஈ',
        type: 'learn',
        xpReward: 15,
        signs: [
          {
            id: 'a',
            word: 'A',
            tamil: 'அ',
            meaning: 'Vowel "a" (as in "about")',
            instructions: 'Extend your index finger upward with your fist closed. Hold steady for a moment.',
            emoji: '☝️',
            animationType: 'point-up',
            steps: [
              'Make a fist with right hand',
              'Extend index finger upward',
              'Hold the position steady'
            ],
            audioText: 'அ. The Tamil vowel a, as in about.'
          },
          {
            id: 'aa',
            word: 'Aa',
            tamil: 'ஆ',
            meaning: 'Vowel "aa" (as in "father")',
            instructions: 'Show a flat open palm facing forward, then push it forward slightly.',
            emoji: '✋',
            animationType: 'palm-push',
            steps: [
              'Open right hand, palm facing forward',
              'Push hand forward slightly',
              'Return to neutral position'
            ],
            audioText: 'ஆ. The Tamil vowel aa, as in father.'
          },
          {
            id: 'i',
            word: 'I',
            tamil: 'இ',
            meaning: 'Vowel "i" (as in "it")',
            instructions: 'Extend your pinky finger upward while keeping other fingers in a fist.',
            emoji: '🤙',
            animationType: 'pinky-up',
            steps: [
              'Make a fist with right hand',
              'Extend only the pinky finger up',
              'Hold the position'
            ],
            audioText: 'இ. The Tamil vowel i, as in it.'
          },
          {
            id: 'ee',
            word: 'Ee',
            tamil: 'ஈ',
            meaning: 'Vowel "ee" (as in "see")',
            instructions: 'Extend your pinky finger and push the hand forward with a small motion.',
            emoji: '🤙',
            animationType: 'pinky-push',
            steps: [
              'Extend pinky finger upward',
              'Push hand forward gently',
              'Return to neutral'
            ],
            audioText: 'ஈ. The Tamil vowel ee, as in see.'
          }
        ]
      },
      {
        id: 'vowel-2',
        title: 'More Vowels: உ ஊ எ ஏ',
        tamilTitle: 'மேலும் உயிர்: உ ஊ எ ஏ',
        type: 'learn',
        xpReward: 15,
        signs: [
          {
            id: 'u',
            word: 'U',
            tamil: 'உ',
            meaning: 'Vowel "u" (as in "put")',
            instructions: 'Make a fist and extend your thumb upward. Hold the thumbs-up position.',
            emoji: '👍',
            animationType: 'thumbs-up',
            steps: [
              'Make a fist with right hand',
              'Extend thumb upward',
              'Hold thumbs-up position'
            ],
            audioText: 'உ. The Tamil vowel u, as in put.'
          },
          {
            id: 'oo',
            word: 'Oo',
            tamil: 'ஊ',
            meaning: 'Vowel "oo" (as in "moon")',
            instructions: 'Show thumbs-up and push your hand forward with a short motion.',
            emoji: '👍',
            animationType: 'thumb-push',
            steps: [
              'Make thumbs-up with right hand',
              'Push hand forward',
              'Return to position'
            ],
            audioText: 'ஊ. The Tamil vowel oo, as in moon.'
          },
          {
            id: 'e',
            word: 'E',
            tamil: 'எ',
            meaning: 'Vowel "e" (as in "end")',
            instructions: 'Extend your index and middle fingers in a V-shape (peace sign), palm facing forward.',
            emoji: '✌️',
            animationType: 'peace',
            steps: [
              'Make a fist with right hand',
              'Extend index and middle fingers in V',
              'Palm facing forward'
            ],
            audioText: 'எ. The Tamil vowel e, as in end.'
          },
          {
            id: 'ae',
            word: 'Ae',
            tamil: 'ஏ',
            meaning: 'Vowel "ae" (as in "say")',
            instructions: 'Show V-sign and push forward gently.',
            emoji: '✌️',
            animationType: 'peace-push',
            steps: [
              'Show V-sign with fingers',
              'Push hand forward',
              'Return to position'
            ],
            audioText: 'ஏ. The Tamil vowel ae, as in say.'
          }
        ]
      },
      {
        id: 'vowel-quiz',
        title: 'Vowels Quiz',
        tamilTitle: 'உயிர் எழுத்து தேர்வு',
        type: 'quiz',
        xpReward: 25,
        quizPool: ['a', 'aa', 'i', 'ee', 'u', 'oo', 'e', 'ae']
      }
    ]
  },
  {
    id: 3,
    title: 'Numbers',
    tamilTitle: 'எண்கள்',
    icon: '🔢',
    color: '#F7B801',
    description: 'Learn number signs 1-5',
    lessons: [
      {
        id: 'num-1',
        title: 'Numbers 1-5',
        tamilTitle: 'எண்கள் ௧-௫',
        type: 'learn',
        xpReward: 15,
        signs: [
          {
            id: 'onru',
            word: 'Onru',
            tamil: 'ஒன்று (௧)',
            meaning: 'One (1)',
            instructions: 'Hold up your index finger with fist closed, palm facing forward.',
            emoji: '☝️',
            animationType: 'one',
            steps: [
              'Make a fist, palm facing out',
              'Raise index finger',
              'Hold steady'
            ],
            audioText: 'ஒன்று. Onru. One.'
          },
          {
            id: 'irandu',
            word: 'Irandu',
            tamil: 'இரண்டு (௨)',
            meaning: 'Two (2)',
            instructions: 'Show index and middle fingers in a V-shape, palm facing forward.',
            emoji: '✌️',
            animationType: 'two',
            steps: [
              'Make a fist, palm facing out',
              'Extend index and middle fingers',
              'Hold V-shape steady'
            ],
            audioText: 'இரண்டு. Irandu. Two.'
          },
          {
            id: 'moondru',
            word: 'Moondru',
            tamil: 'மூன்று (௩)',
            meaning: 'Three (3)',
            instructions: 'Extend index, middle, and ring fingers upward, palm facing forward.',
            emoji: '🤟',
            animationType: 'three',
            steps: [
              'Make a fist, palm facing out',
              'Extend three middle fingers',
              'Hold position'
            ],
            audioText: 'மூன்று. Moondru. Three.'
          },
          {
            id: 'naangu',
            word: 'Naangu',
            tamil: 'நான்கு (௪)',
            meaning: 'Four (4)',
            instructions: 'Extend four fingers (all except thumb), palm facing forward.',
            emoji: '🖖',
            animationType: 'four',
            steps: [
              'Open hand, palm facing out',
              'Tuck thumb into palm',
              'Show four fingers'
            ],
            audioText: 'நான்கு. Naangu. Four.'
          },
          {
            id: 'ainthu',
            word: 'Ainthu',
            tamil: 'ஐந்து (௫)',
            meaning: 'Five (5)',
            instructions: 'Show fully open hand with all five fingers spread, palm facing forward.',
            emoji: '🖐️',
            animationType: 'five',
            steps: [
              'Open hand completely',
              'Spread all five fingers',
              'Palm facing forward'
            ],
            audioText: 'ஐந்து. Ainthu. Five.'
          }
        ]
      },
      {
        id: 'num-quiz',
        title: 'Numbers Quiz',
        tamilTitle: 'எண்கள் தேர்வு',
        type: 'quiz',
        xpReward: 25,
        quizPool: ['onru', 'irandu', 'moondru', 'naangu', 'ainthu']
      }
    ]
  },
  {
    id: 4,
    title: 'Family',
    tamilTitle: 'குடும்பம்',
    icon: '👨‍👩‍👧‍👦',
    color: '#6C5CE7',
    description: 'Learn family-related signs',
    lessons: [
      {
        id: 'family-1',
        title: 'Parents & Siblings',
        tamilTitle: 'பெற்றோர் & உடன்பிறப்புகள்',
        type: 'learn',
        xpReward: 15,
        signs: [
          {
            id: 'amma',
            word: 'Amma',
            tamil: 'அம்மா',
            meaning: 'Mother / Mom',
            instructions: 'Touch your right cheek gently with an open palm, then bring the hand down smoothly.',
            emoji: '🤱',
            animationType: 'mother',
            steps: [
              'Open right hand, palm inward',
              'Touch right cheek gently',
              'Slide hand down smoothly'
            ],
            audioText: 'அம்மா. Amma. Mother.'
          },
          {
            id: 'appa',
            word: 'Appa',
            tamil: 'அப்பா',
            meaning: 'Father / Dad',
            instructions: 'Touch your forehead with the fingertips of your right hand, then bring the hand forward.',
            emoji: '👨',
            animationType: 'father',
            steps: [
              'Right hand fingertips together',
              'Touch forehead lightly',
              'Move hand forward and down'
            ],
            audioText: 'அப்பா. Appa. Father.'
          },
          {
            id: 'akka',
            word: 'Akka',
            tamil: 'அக்கா',
            meaning: 'Elder Sister',
            instructions: 'Make a pinching motion near your right ear with thumb and index finger, then move hand outward.',
            emoji: '👩',
            animationType: 'sister',
            steps: [
              'Pinch thumb and index finger',
              'Place near right ear',
              'Move hand outward'
            ],
            audioText: 'அக்கா. Akka. Elder sister.'
          },
          {
            id: 'anna',
            word: 'Anna',
            tamil: 'அண்ணா',
            meaning: 'Elder Brother',
            instructions: 'Tap your right shoulder twice with your right hand fingers.',
            emoji: '👦',
            animationType: 'brother',
            steps: [
              'Right hand fingers together',
              'Tap right shoulder once',
              'Tap right shoulder again'
            ],
            audioText: 'அண்ணா. Anna. Elder brother.'
          }
        ]
      },
      {
        id: 'family-2',
        title: 'Common Phrases',
        tamilTitle: 'பொதுவான சொற்றொடர்கள்',
        type: 'learn',
        xpReward: 15,
        signs: [
          {
            id: 'aam',
            word: 'Aam',
            tamil: 'ஆம்',
            meaning: 'Yes',
            instructions: 'Make a fist and nod it forward like a head nod, moving your fist down and up.',
            emoji: '👍',
            animationType: 'yes',
            steps: [
              'Make a fist with right hand',
              'Nod fist forward/down',
              'Like a nodding head motion'
            ],
            audioText: 'ஆம். Aam. Yes.'
          },
          {
            id: 'illai',
            word: 'Illai',
            tamil: 'இல்லை',
            meaning: 'No',
            instructions: 'Extend your index finger and wave it from side to side in a "no" gesture.',
            emoji: '👆',
            animationType: 'no',
            steps: [
              'Extend index finger upward',
              'Wave finger side to side',
              'Shake head slightly too'
            ],
            audioText: 'இல்லை. Illai. No.'
          },
          {
            id: 'naan',
            word: 'Naan',
            tamil: 'நான்',
            meaning: 'I / Me',
            instructions: 'Point your index finger towards your own chest.',
            emoji: '👈',
            animationType: 'me',
            steps: [
              'Extend index finger',
              'Point towards your own chest',
              'Hold the position'
            ],
            audioText: 'நான். Naan. I, me.'
          },
          {
            id: 'nee',
            word: 'Nee',
            tamil: 'நீ',
            meaning: 'You',
            instructions: 'Point your index finger forward towards the other person.',
            emoji: '👉',
            animationType: 'you',
            steps: [
              'Extend index finger',
              'Point forward at the person',
              'Hold the position'
            ],
            audioText: 'நீ. Nee. You.'
          }
        ]
      },
      {
        id: 'family-quiz',
        title: 'Family & Phrases Quiz',
        tamilTitle: 'குடும்பம் & சொற்றொடர் தேர்வு',
        type: 'quiz',
        xpReward: 25,
        quizPool: ['amma', 'appa', 'akka', 'anna', 'aam', 'illai', 'naan', 'nee']
      }
    ]
  }
];

// Flatten all signs for easy lookup
function getAllSigns() {
  const signs = [];
  UNITS.forEach(unit => {
    unit.lessons.forEach(lesson => {
      if (lesson.signs) {
        signs.push(...lesson.signs);
      }
    });
  });
  return signs;
}

function getSignById(id) {
  return getAllSigns().find(s => s.id === id) || null;
}

function getQuizPoolSigns(poolIds) {
  return poolIds.map(id => getSignById(id)).filter(Boolean);
}

const ACHIEVEMENTS = [
  {
    id: 'first-lesson',
    title: 'First Steps',
    icon: '🌱',
    description: 'Complete your first lesson',
    condition: (user) => (user.completedLessons || []).length >= 1
  },
  {
    id: 'five-lessons',
    title: 'Quick Learner',
    icon: '📚',
    description: 'Complete 5 lessons',
    condition: (user) => (user.completedLessons || []).length >= 5
  },
  {
    id: 'perfect-quiz',
    title: 'Perfect Score',
    icon: '💯',
    description: 'Get 100% on a quiz',
    condition: (user) => user.hasPerfectQuiz === true
  },
  {
    id: 'streak-3',
    title: 'On Fire',
    icon: '🔥',
    description: 'Maintain a 3-day streak',
    condition: (user) => (user.streak || 0) >= 3
  },
  {
    id: 'streak-7',
    title: 'Week Warrior',
    icon: '⚔️',
    description: 'Maintain a 7-day streak',
    condition: (user) => (user.streak || 0) >= 7
  },
  {
    id: 'xp-100',
    title: 'Century',
    icon: '⭐',
    description: 'Earn 100 XP',
    condition: (user) => (user.xp || 0) >= 100
  },
  {
    id: 'xp-500',
    title: 'Star Student',
    icon: '🌟',
    description: 'Earn 500 XP',
    condition: (user) => (user.xp || 0) >= 500
  },
  {
    id: 'all-greetings',
    title: 'Social Butterfly',
    icon: '🦋',
    description: 'Complete all greeting lessons',
    condition: (user) => {
      const greetLessons = ['greet-1', 'greet-2', 'greet-quiz'];
      return greetLessons.every(l => (user.completedLessons || []).includes(l));
    }
  }
];
