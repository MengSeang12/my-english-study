window.STUDY_UNITS_PART1 = [
  {
    id: "unit-1",
    number: 1,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "Alphabet, Sounds & Basic Greetings",
    subtitle: "Learn the 26 English letters, basic sounds, and polite greetings",
    goal: "Say and spell the English alphabet, and use basic polite greetings.",
    minutes: 15,
    interactivePad: {
      title: "Click Any Letter to Hear It",
      hint: "The 5 vowels are A, E, I, O, U. All other 21 letters are consonants.",
      items: [
        { label: "A a", speakText: "A", sub: "vowel" },
        { label: "B b", speakText: "B", sub: "consonant" },
        { label: "C c", speakText: "C", sub: "consonant" },
        { label: "D d", speakText: "D", sub: "consonant" },
        { label: "E e", speakText: "E", sub: "vowel" },
        { label: "F f", speakText: "F", sub: "consonant" },
        { label: "G g", speakText: "G", sub: "consonant" },
        { label: "H h", speakText: "H", sub: "consonant" },
        { label: "I i", speakText: "I", sub: "vowel" },
        { label: "J j", speakText: "J", sub: "consonant" },
        { label: "K k", speakText: "K", sub: "consonant" },
        { label: "L l", speakText: "L", sub: "consonant" },
        { label: "M m", speakText: "M", sub: "consonant" },
        { label: "N n", speakText: "N", sub: "consonant" },
        { label: "O o", speakText: "O", sub: "vowel" },
        { label: "P p", speakText: "P", sub: "consonant" },
        { label: "Q q", speakText: "Q", sub: "consonant" },
        { label: "R r", speakText: "R", sub: "consonant" },
        { label: "S s", speakText: "S", sub: "consonant" },
        { label: "T t", speakText: "T", sub: "consonant" },
        { label: "U u", speakText: "U", sub: "vowel" },
        { label: "V v", speakText: "V", sub: "consonant" },
        { label: "W w", speakText: "W", sub: "consonant" },
        { label: "X x", speakText: "X", sub: "consonant" },
        { label: "Y y", speakText: "Y", sub: "consonant" },
        { label: "Z z", speakText: "Z", sub: "consonant" }
      ]
    },
    words: [
      { id: "u1-w1", word: "good morning", part: "greeting", meaning: "hello in the morning before 12:00", example: "Good morning! How are you?", tip: "Afternoon: Good afternoon. Evening: Good evening." },
      { id: "u1-w2", word: "goodbye", part: "greeting", meaning: "what you say when leaving someone", example: "Goodbye! See you tomorrow.", tip: "Short friendly word: Bye!" },
      { id: "u1-w3", word: "spell", part: "verb", meaning: "to say or write each letter of a word", example: "Can you spell your name, please?", tip: "Example: M-A-Y-A." },
      { id: "u1-w4", word: "letter", part: "noun", meaning: "one symbol of the alphabet like A, B, or C", example: "The word 'cat' has three letters.", tip: "English has 26 letters." },
      { id: "u1-w5", word: "word", part: "noun", meaning: "a group of letters with meaning", example: "'Book' is a short English word.", tip: "Learn 5 new words a day." },
      { id: "u1-w6", word: "sorry", part: "polite word", meaning: "what you say when you make a mistake or ask again", example: "Sorry, can you say that again?", tip: "Very useful when listening to English." },
      { id: "u1-w7", word: "excuse me", part: "polite phrase", meaning: "what you say to get polite attention or pass by", example: "Excuse me, where is room two?", tip: "Always polite with strangers." },
      { id: "u1-w8", word: "yes / no", part: "basic words", meaning: "agreeing (yes) or disagreeing (no)", example: "Yes, please! No, thank you.", tip: "Adding 'please' or 'thank you' sounds kind." }
    ],
    grammar: {
      title: "Capital Letters, Vowels, and 'a' vs. 'an'",
      summary: "Learn when to use big letters (A, B, C) and when to say 'a' or 'an' before a word.",
      points: [
        {
          heading: "Capital Letters (Big Letters)",
          explanation: "Use a capital letter at the start of every sentence, for people's names, cities, days, and always for the word 'I'.",
          pattern: "Hello! My name is Sara. I live in Tokyo.",
          examples: [
            "I am a student. (Always big 'I', never 'i'.)",
            "Today is Monday.",
            "My friend's name is Alex."
          ]
        },
        {
          heading: "Using 'a' and 'an' for One Thing",
          explanation: "Use 'an' before vowel sounds (a, e, i, o, u). Use 'a' before consonant sounds.",
          pattern: "an + vowel sound (a, e, i, o, u)  |  a + consonant sound",
          examples: [
            "a book, a pen, a teacher",
            "an apple, an egg, an orange, an umbrella",
            "Can you spell 'umbrella'? U-M-B-R-E-L-L-A."
          ]
        }
      ],
      mistakes: [
        { wrong: "i am happy today.", right: "I am happy today.", why: "The word 'I' is always a capital letter." },
        { wrong: "a orange", right: "an orange", why: "'Orange' starts with the vowel sound 'o', so use 'an'." }
      ]
    },
    reading: {
      title: "First Day in English Class",
      text: [
        "Good morning! Today is Monday, and Leo is in a new study group.",
        "The teacher smiles and says, 'Welcome! What is your name?'",
        "Leo says, 'My name is Leo.' The teacher asks, 'Can you spell it, please?'",
        "Leo spells slowly: 'L-E-O.'",
        "Then the teacher gives everyone a pen and an orange notebook. Leo says, 'Thank you!'"
      ],
      questions: [
        { q: "How does Leo spell his name?", options: ["L-E-O", "L-I-O", "M-A-Y-A"], answer: 0, why: "Leo spells 'L-E-O'." },
        { q: "What does the teacher give everyone?", options: ["A phone and an apple", "A pen and an orange notebook", "A coffee and a map"], answer: 1, why: "The story says: 'a pen and an orange notebook'." }
      ]
    },
    speaking: {
      title: "Spelling Your Name Politely",
      scene: "At a hotel or reception desk.",
      dialogue: [
        { speaker: "Reception", line: "Good morning! How can I help you?" },
        { speaker: "You", line: "Hello! My name is Maya Chen." },
        { speaker: "Reception", line: "Sorry, could you spell your first name, please?" },
        { speaker: "You", line: "Sure! M-A-Y-A." },
        { speaker: "Reception", line: "Thank you, Maya. Welcome!" },
        { speaker: "You", line: "Thank you very much. Have a nice day!" }
      ],
      soloPrompts: [
        "Good morning! My name is ________. I spell it ________.",
        "Excuse me, could you say that again slowly, please?"
      ]
    },
    quiz: [
      { q: "How many letters are in the English alphabet?", options: ["24", "26", "30"], answer: 1, why: "There are 26 letters from A to Z." },
      { q: "Which group are ALL vowels?", options: ["A, E, I, O, U", "B, C, D, F, G", "A, B, C, D, E"], answer: 0, why: "The 5 English vowels are A, E, I, O, and U." },
      { q: "Choose the right article: '_____ umbrella'", options: ["a", "an", "two"], answer: 1, why: "'Umbrella' begins with a vowel sound, so use 'an'." },
      { q: "Choose the sentence with right capital letters:", options: ["i live in paris.", "I live in Paris.", "i live in Paris."], answer: 1, why: "'I' and city names like 'Paris' always use capital letters." },
      { q: "What do you say when you didn't hear clearly?", options: ["Goodbye!", "Sorry, can you say that again?", "Good morning!"], answer: 1, why: "'Sorry, can you say that again?' is polite and clear." }
    ]
  },
  {
    id: "unit-2",
    number: 2,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "Numbers, Time, Days & Months",
    subtitle: "Count, tell the time, and talk about days and dates",
    goal: "Say numbers 1–100, tell clock time, and use in, on, and at with time.",
    minutes: 15,
    interactivePad: {
      title: "Click Any Number or Time Phrase to Hear It",
      hint: "Notice '-teen' (13–19) vs. '-ty' (30–90). Practice listening to the difference!",
      items: [
        { label: "1–5", speakText: "one, two, three, four, five", sub: "1 to 5" },
        { label: "6–10", speakText: "six, seven, eight, nine, ten", sub: "6 to 10" },
        { label: "11–15", speakText: "eleven, twelve, thirteen, fourteen, fifteen", sub: "11 to 15" },
        { label: "16–20", speakText: "sixteen, seventeen, eighteen, nineteen, twenty", sub: "16 to 20" },
        { label: "30 / 40 / 50", speakText: "thirty, forty, fifty", sub: "tens" },
        { label: "60 / 70 / 80", speakText: "sixty, seventy, eighty", sub: "tens" },
        { label: "90 / 100", speakText: "ninety, one hundred", sub: "big numbers" },
        { label: "8:00", speakText: "eight o'clock", sub: "exact hour" },
        { label: "8:15", speakText: "eight fifteen, or quarter past eight", sub: "15 min past" },
        { label: "8:30", speakText: "eight thirty, or half past eight", sub: "30 min past" },
        { label: "8:45", speakText: "eight forty-five, or quarter to nine", sub: "15 min before" },
        { label: "Weekdays", speakText: "Monday, Tuesday, Wednesday, Thursday, Friday", sub: "work days" },
        { label: "Weekend", speakText: "Saturday, Sunday", sub: "weekend" }
      ]
    },
    words: [
      { id: "u2-w1", word: "o'clock", part: "time word", meaning: "used after an exact hour like 7:00", example: "Dinner is at seven o'clock.", tip: "Only use 'o'clock' on exact hours (not 7:30)." },
      { id: "u2-w2", word: "half past", part: "time phrase", meaning: "30 minutes after the hour (example: 2:30)", example: "The train leaves at half past two.", tip: "You can also simply say 'two thirty'." },
      { id: "u2-w3", word: "minute", part: "noun", meaning: "60 seconds; a short unit of time", example: "Wait five minutes, please.", tip: "60 minutes = 1 hour." },
      { id: "u2-w4", word: "hour", part: "noun", meaning: "60 minutes", example: "I study English for one hour.", tip: "The 'h' is silent, so say 'an hour'." },
      { id: "u2-w5", word: "week", part: "noun", meaning: "7 days from Monday to Sunday", example: "There are seven days in a week.", tip: "This week, next week, last week." },
      { id: "u2-w6", word: "month", part: "noun", meaning: "one of the 12 parts of a year", example: "My birthday is in May.", tip: "January, February, March, April, May, June..." },
      { id: "u2-w7", word: "early", part: "adj / adv", meaning: "before the usual time", example: "I arrived ten minutes early.", tip: "Opposite: late." },
      { id: "u2-w8", word: "late", part: "adj / adv", meaning: "after the usual time", example: "Sorry I am late!", tip: "Opposite: early or on time." }
    ],
    grammar: {
      title: "Time Prepositions: at, on, in",
      summary: "Use three small words to talk clearly about exact times, days, and months.",
      points: [
        {
          heading: "At (Clock Times) • On (Days & Dates) • In (Months & Parts of Day)",
          explanation: "Think of a pyramid: AT is smallest (exact time), ON is medium (one day), IN is biggest (months, years, morning/afternoon).",
          pattern: "at 7:30  •  on Monday / on June 5  •  in May / in the morning",
          examples: [
            "The class starts at nine o'clock.",
            "We meet on Tuesday and Thursday.",
            "My holiday is in August."
          ]
        },
        {
          heading: "Asking About Time & Dates",
          explanation: "Use 'What time...' for the clock, and 'When...' or 'What day...' for days and dates.",
          pattern: "What time is it? — It is 3:15.  |  What day is today? — Today is Friday.",
          examples: [
            "Excuse me, what time is it?",
            "It is ten twenty.",
            "When is your birthday? — It is on October 12."
          ]
        }
      ],
      mistakes: [
        { wrong: "I go to work in Monday.", right: "I go to work on Monday.", why: "Always use 'on' (not 'in') with days of the week." },
        { wrong: "The meeting is on 3:00.", right: "The meeting is at 3:00.", why: "Always use 'at' for clock times." }
      ]
    },
    reading: {
      title: "A Busy Week in May",
      text: [
        "Sam keeps a small calendar on his desk. This week in May is very busy.",
        "On Monday, he has a dentist appointment at nine thirty in the morning.",
        "On Wednesday, his English class starts at half past six in the evening.",
        "On Friday at five o'clock, Sam meets twenty friends for his sister's birthday party.",
        "He tries to arrive ten minutes early so he is never late!"
      ],
      questions: [
        { q: "What time is Sam's dentist appointment on Monday?", options: ["At 6:30", "At 9:30", "At 5:00"], answer: 1, why: "The story says: 'at nine thirty in the morning'." },
        { q: "When is the birthday party?", options: ["On Friday at 5:00", "On Wednesday at 6:30", "On Monday at 9:30"], answer: 0, why: "The party is 'On Friday at five o'clock'." }
      ]
    },
    speaking: {
      title: "Asking the Time and Making a Plan",
      scene: "Two coworkers talk in the hallway.",
      dialogue: [
        { speaker: "Ana", line: "Excuse me, Ben. What time is it right now?" },
        { speaker: "Ben", line: "It is two forty-five. Why?" },
        { speaker: "Ana", line: "Our team meeting is at three o'clock!" },
        { speaker: "Ben", line: "Oh, we have fifteen minutes. What day is our next English lesson?" },
        { speaker: "Ana", line: "It is on Thursday at seven thirty in the evening." },
        { speaker: "Ben", line: "Great, I will be on time!" }
      ],
      soloPrompts: [
        "Today is ________, and the time is ________.",
        "My favorite month is ________. On weekends, I wake up at ________."
      ]
    },
    quiz: [
      { q: "Complete: 'The bus arrives _____ 8:15.'", options: ["at", "on", "in"], answer: 0, why: "Use 'at' for clock times." },
      { q: "Complete: 'We do not work _____ Sunday.'", options: ["at", "on", "in"], answer: 1, why: "Use 'on' for days of the week." },
      { q: "Complete: 'School starts _____ September.'", options: ["at", "on", "in"], answer: 2, why: "Use 'in' for months." },
      { q: "Another way to say '4:30' is:", options: ["half past four", "four o'clock", "quarter to four"], answer: 0, why: "'Half past four' means 30 minutes after four (4:30)." },
      { q: "Which word means 'an amount of 60 minutes'?", options: ["minute", "hour", "month"], answer: 1, why: "One hour equals 60 minutes." }
    ]
  },
  {
    id: "unit-3",
    number: 3,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "Hello & Everyday Introductions",
    subtitle: "Say hello, share your name, and talk about feelings",
    goal: "Introduce yourself and use am, is, and are in simple sentences.",
    minutes: 15,
    words: [
      { id: "u3-w1", word: "hello", part: "greeting", meaning: "a friendly word you say when you meet someone", example: "Hello! Nice to meet you.", tip: "Use 'Hello' anytime. Use 'Hi' with friends." },
      { id: "u3-w2", word: "name", part: "noun", meaning: "the word people call you", example: "My name is Maya.", tip: "Ask: 'What is your name?'" },
      { id: "u3-w3", word: "friend", part: "noun", meaning: "a person you like and know well", example: "Alex is my friend.", tip: "Plural (more than one): friends." },
      { id: "u3-w4", word: "student", part: "noun", meaning: "a person who is learning something", example: "I am an English student.", tip: "Use 'a student' or 'an English student'." },
      { id: "u3-w5", word: "teacher", part: "noun", meaning: "a person who helps others learn", example: "She is a kind teacher.", tip: "Verb: teach. Person: teacher." },
      { id: "u3-w6", word: "happy", part: "adjective", meaning: "feeling good and smiling", example: "I am happy today.", tip: "Opposite: sad." },
      { id: "u3-w7", word: "tired", part: "adjective", meaning: "needing rest or sleep", example: "He is tired after work.", tip: "Say 'I am tired' (not 'I have tired')." },
      { id: "u3-w8", word: "today", part: "time word", meaning: "this day, right now", example: "Today is a sunny day.", tip: "Put 'today' at the start or end of a sentence." }
    ],
    grammar: {
      title: "Using 'am', 'is', and 'are' (Verb: to be)",
      summary: "In English, every sentence needs a verb. Use 'am', 'is', or 'are' to say who someone is or how they feel.",
      points: [
        {
          heading: "Match the person with am / is / are",
          explanation: "Use 'am' with I. Use 'is' with one person or thing (he, she, it). Use 'are' with you, we, and they.",
          pattern: "I am (I'm) • He/She/It is (He's) • You/We/They are (You're)",
          examples: ["I am a student. / I'm a student.", "She is happy today. / She's happy today.", "We are friends. / We're friends."]
        },
        {
          heading: "Negative (not) and Questions",
          explanation: "Add 'not' after am/is/are to say no. Put am/is/are first to ask a question.",
          pattern: "Subject + am/is/are + not  |  Am/Is/Are + subject ...?",
          examples: ["I am not tired.", "Are you a teacher? — Yes, I am.", "Is he from Canada? — No, he isn't."]
        }
      ],
      mistakes: [
        { wrong: "I student.", right: "I am a student.", why: "Always include 'am' and 'a' before a single job or role." },
        { wrong: "She are happy.", right: "She is happy.", why: "Use 'is' (not 'are') for one person like he, she, or Maya." }
      ]
    },
    reading: {
      title: "Meet Maya",
      text: [
        "Hello! My name is Maya. I am twenty-five years old.",
        "I am a new English student. Today is my first day of study.",
        "My friend Leo is also a student. He is very friendly and kind.",
        "Our teacher is Ms. Lin. She is always patient and helpful.",
        "I am a little tired tonight, but I am very happy to learn English!"
      ],
      questions: [
        { q: "Who is Leo?", options: ["Maya's teacher", "Maya's friend", "Maya's brother"], answer: 1, why: "The story says: 'My friend Leo is also a student.'" },
        { q: "How does Maya feel tonight?", options: ["Angry and sad", "Tired, but happy", "Hungry and cold"], answer: 1, why: "The story says: 'I am a little tired tonight, but I am very happy.'" }
      ]
    },
    speaking: {
      title: "Meeting Someone New",
      scene: "Two people say hello at a café.",
      dialogue: [
        { speaker: "Alex", line: "Hello! My name is Alex. What is your name?" },
        { speaker: "Maya", line: "Hi, Alex! I am Maya. Nice to meet you." },
        { speaker: "Alex", line: "Nice to meet you too. How are you today?" },
        { speaker: "Maya", line: "I am good, thank you. And you?" },
        { speaker: "Alex", line: "I am great! Are you a student?" },
        { speaker: "Maya", line: "Yes, I am. I study English every day." }
      ],
      soloPrompts: ["Hello! My name is ________.", "I am from ________. Today I feel ________."]
    },
    quiz: [
      { q: "Choose the right sentence:", options: ["I is happy.", "I am happy.", "I are happy."], answer: 1, why: "Always use 'am' with 'I'." },
      { q: "Complete: '_____ your name?'", options: ["What is", "Who are", "How am"], answer: 0, why: "We ask 'What is your name?' to learn someone's name." },
      { q: "Complete: 'Leo and Maya _____ friends.'", options: ["am", "is", "are"], answer: 2, why: "Leo and Maya are two people (they), so we use 'are'." },
      { q: "Which word means 'needing rest or sleep'?", options: ["happy", "tired", "today"], answer: 1, why: "'Tired' means you need rest or sleep." },
      { q: "How do you ask a yes/no question with 'she is'?", options: ["Is she a teacher?", "She is a teacher?", "Are she a teacher?"], answer: 0, why: "Move 'Is' to the front to make a question." }
    ]
  },
  {
    id: "unit-4",
    number: 4,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "My Family & People Around Me",
    subtitle: "Talk about family, possessions, and describing people",
    goal: "Use my/your/his/her and have/has to talk about your family.",
    minutes: 15,
    words: [
      { id: "u4-w1", word: "family", part: "noun", meaning: "parents, children, brothers, and sisters", example: "I love my family.", tip: "Use 'is' with 'family': My family is small." },
      { id: "u4-w2", word: "mother", part: "noun", meaning: "a female parent (also called 'mom')", example: "My mother is a nurse.", tip: "'Mom' is warm and informal." },
      { id: "u4-w3", word: "father", part: "noun", meaning: "a male parent (also called 'dad')", example: "His father has a blue car.", tip: "'Dad' is warm and informal." },
      { id: "u4-w4", word: "sister", part: "noun", meaning: "a girl or woman with the same parents as you", example: "I have one older sister.", tip: "Male version: brother." },
      { id: "u4-w5", word: "brother", part: "noun", meaning: "a boy or man with the same parents as you", example: "Her brother is tall.", tip: "You can say 'older brother' or 'younger brother'." },
      { id: "u4-w6", word: "kind", part: "adjective", meaning: "friendly, caring, and nice to other people", example: "My grandmother is very kind.", tip: "Also used in: 'It is kind of you.'" },
      { id: "u4-w7", word: "tall", part: "adjective", meaning: "having big height from bottom to top", example: "My brother is tall.", tip: "Opposite for people: short." },
      { id: "u4-w8", word: "home", part: "noun", meaning: "the place where you live", example: "Our home is quiet and warm.", tip: "Say 'at home' (no 'the')." }
    ],
    grammar: {
      title: "Possessives (my, his, her) & Have / Has",
      summary: "Show who owns something, and say what people have.",
      points: [
        {
          heading: "My, Your, His, Her, Our, Their",
          explanation: "Use 'his' for a man/boy and 'her' for a woman/girl.",
          pattern: "I → my • You → your • He → his • She → her • We → our • They → their",
          examples: ["This is my sister. Her name is Anna.", "That is my father. His car is white.", "We live with our parents."]
        },
        {
          heading: "Have vs. Has",
          explanation: "Use 'has' with he, she, it, or one person. Use 'have' with I, you, we, they.",
          pattern: "I/You/We/They have  |  He/She/It has",
          examples: ["I have two brothers.", "She has a small dog.", "Do you have a sister? — Yes, I do."]
        }
      ],
      mistakes: [
        { wrong: "He have a sister.", right: "He has a sister.", why: "With he, she, or it, always use 'has'." },
        { wrong: "She loves his mother. (about a girl's mother)", right: "She loves her mother.", why: "Use 'her' for a female person, and 'his' for a male person." }
      ]
    },
    reading: {
      title: "Sam's Big Family",
      text: [
        "Sam has a big, warm family. They live together in a sunny house.",
        "His mother is a cook, and his father is a bus driver.",
        "Sam has two sisters and one younger brother.",
        "His sisters are funny and helpful. His brother is ten years old.",
        "They also have a friendly cat. On Sundays, the whole family eats dinner at home."
      ],
      questions: [
        { q: "How many sisters does Sam have?", options: ["One", "Two", "Three"], answer: 1, why: "The text says: 'Sam has two sisters and one younger brother.'" },
        { q: "What does Sam's father do?", options: ["He is a teacher", "He is a cook", "He is a bus driver"], answer: 2, why: "The text says: 'his father is a bus driver.'" }
      ]
    },
    speaking: {
      title: "Talking About Family",
      scene: "Maya and Sam look at a photo.",
      dialogue: [
        { speaker: "Maya", line: "Is this a photo of your family?" },
        { speaker: "Sam", line: "Yes, it is! That is my mother, and this is my father." },
        { speaker: "Maya", line: "Your mother has a nice smile. Do you have brothers or sisters?" },
        { speaker: "Sam", line: "I have two sisters and one brother. What about you?" },
        { speaker: "Maya", line: "I have one brother. His name is Ben." },
        { speaker: "Sam", line: "That's nice! How old is Ben?" }
      ],
      soloPrompts: ["I have ________ brother(s) and ________ sister(s).", "My mother / friend is very ________."]
    },
    quiz: [
      { q: "Complete: 'She _____ a new phone.'", options: ["have", "has", "is have"], answer: 1, why: "Use 'has' with 'she'." },
      { q: "Complete: 'My brother is tall. _____ name is David.'", options: ["Her", "His", "Their"], answer: 1, why: "Use 'His' for a male person." },
      { q: "Complete: 'We _____ a small dog at home.'", options: ["have", "has", "having"], answer: 0, why: "Use 'have' with 'we'." },
      { q: "Which word means 'a female parent'?", options: ["sister", "mother", "friend"], answer: 1, why: "'Mother' is a female parent." },
      { q: "Choose the correct sentence:", options: ["They live in our home.", "They live in they home.", "She have two cats."], answer: 0, why: "'They live in our home' is grammatically correct." }
    ]
  },
  {
    id: "unit-5",
    number: 5,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "My Daily Routine",
    subtitle: "Talk about habits and your normal day",
    goal: "Use the Present Simple to describe what you do every day.",
    minutes: 15,
    words: [
      { id: "u5-w1", word: "wake up", part: "verb", meaning: "to stop sleeping and open your eyes", example: "I wake up at 7 o'clock.", tip: "'Get up' means to get out of bed." },
      { id: "u5-w2", word: "breakfast", part: "noun", meaning: "the first meal in the morning", example: "I eat eggs for breakfast.", tip: "Meals: breakfast, lunch, dinner." },
      { id: "u5-w3", word: "work", part: "verb / noun", meaning: "to do a job", example: "She works in an office.", tip: "Add -s for he/she/it: works." },
      { id: "u5-w4", word: "study", part: "verb", meaning: "to read and learn about something", example: "I study English every night.", tip: "With he/she: studies (y → ies)." },
      { id: "u5-w5", word: "morning", part: "noun", meaning: "the early part of the day before 12:00 p.m.", example: "I drink tea in the morning.", tip: "Say: 'in the morning', 'in the afternoon', 'at night'." },
      { id: "u5-w6", word: "evening", part: "noun", meaning: "the time between late afternoon and bedtime", example: "We watch a movie in the evening.", tip: "Say 'Good evening' when you arrive somewhere at night." },
      { id: "u5-w7", word: "sleep", part: "verb", meaning: "to rest with your eyes closed at night", example: "I usually sleep for eight hours.", tip: "Go to bed → sleep." },
      { id: "u5-w8", word: "every day", part: "time phrase", meaning: "all days, Monday to Sunday", example: "He walks to work every day.", tip: "Two words ('every day') = each day." }
    ],
    grammar: {
      title: "Present Simple for Daily Habits",
      summary: "Use the Present Simple for things you do regularly or every day.",
      points: [
        {
          heading: "Add -s for He, She, It",
          explanation: "Keep the base verb for I, you, we, they. Add -s or -es for he, she, it.",
          pattern: "I/You/We/They work  |  He/She/It works",
          examples: ["I drink coffee every morning.", "He drinks tea every morning.", "She studies English for twenty minutes."]
        },
        {
          heading: "Negative (don't / doesn't) & Questions (Do / Does)",
          explanation: "When you use 'doesn't' or 'Does', take the -s off the main verb.",
          pattern: "I don't work  |  She doesn't work  |  Do you work? / Does she work?",
          examples: ["I don't work on Sunday.", "He doesn't eat breakfast.", "What time do you wake up?"]
        }
      ],
      mistakes: [
        { wrong: "She doesn't works today.", right: "She doesn't work today.", why: "'Doesn't' already carries the -s, so use the base verb 'work'." },
        { wrong: "He wake up at 6:00.", right: "He wakes up at 6:00.", why: "With 'he', add -s to the verb: 'wakes'." }
      ]
    },
    reading: {
      title: "A Busy Monday",
      text: [
        "Lina wakes up at 6:30 every Monday morning.",
        "First, she washes her face and eats bread with fruit for breakfast.",
        "At 8:00, she takes the bus to work. She works at a flower shop.",
        "In the afternoon, Lina walks home and cooks a simple dinner.",
        "At 8:30 in the evening, she reads her English book and goes to sleep at 10:30."
      ],
      questions: [
        { q: "How does Lina go to work?", options: ["She walks", "She takes the bus", "She drives a car"], answer: 1, why: "The story says: 'At 8:00, she takes the bus to work.'" },
        { q: "What does Lina do at 8:30 in the evening?", options: ["She reads her English book", "She cooks breakfast", "She goes to the shop"], answer: 0, why: "The story says: 'At 8:30 in the evening, she reads her English book.'" }
      ]
    },
    speaking: {
      title: "What Time Do You Wake Up?",
      scene: "Two friends talk about their morning routine.",
      dialogue: [
        { speaker: "Ben", line: "What time do you usually wake up?" },
        { speaker: "Lina", line: "I wake up at 6:30 on weekdays. How about you?" },
        { speaker: "Ben", line: "I wake up at 7:30. Do you eat breakfast at home?" },
        { speaker: "Lina", line: "Yes, I do. I eat toast and drink tea." },
        { speaker: "Ben", line: "When do you study English?" },
        { speaker: "Lina", line: "I study for twenty minutes every evening." }
      ],
      soloPrompts: ["Every morning, I wake up at ________ and ________.", "In the evening, I ________ and go to sleep at ________."]
    },
    quiz: [
      { q: "Complete: 'My sister _____ in a hospital.'", options: ["work", "works", "working"], answer: 1, why: "'My sister' = she, so add -s: 'works'." },
      { q: "Complete: 'I _____ drink coffee at night.'", options: ["don't", "doesn't", "am not"], answer: 0, why: "Use 'don't' before a verb with 'I'." },
      { q: "Complete: '_____ your brother play soccer?'", options: ["Do", "Does", "Is"], answer: 1, why: "Use 'Does' for questions with 'your brother' (he)." },
      { q: "Choose the right time preposition: 'I study English _____ the morning.'", options: ["on", "at", "in"], answer: 2, why: "Always say 'in the morning'." },
      { q: "Which sentence is correct?", options: ["He doesn't like rain.", "He doesn't likes rain.", "He don't like rain."], answer: 0, why: "After 'doesn't', use the base verb 'like'." }
    ]
  },
  {
    id: "unit-6",
    number: 6,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "Food, Drinks & Ordering",
    subtitle: "Talk about meals and order politely at a café",
    goal: "Use a, an, some, and polite requests like 'I would like...'.",
    minutes: 15,
    words: [
      { id: "u6-w1", word: "water", part: "noun", meaning: "the clear drink we need every day", example: "Can I have some water, please?", tip: "Uncountable: say 'some water' or 'a glass of water'." },
      { id: "u6-w2", word: "coffee", part: "noun", meaning: "a hot brown drink made from coffee beans", example: "I would like a cup of coffee.", tip: "You can say 'a coffee' at a café (meaning one cup)." },
      { id: "u6-w3", word: "bread", part: "noun", meaning: "a common baked food used for sandwiches", example: "There is some bread on the table.", tip: "Uncountable: say 'some bread' or 'a slice of bread'." },
      { id: "u6-w4", word: "apple", part: "noun", meaning: "a round red or green fruit", example: "She eats an apple every afternoon.", tip: "Starts with a vowel sound, so say 'an apple'." },
      { id: "u6-w5", word: "hungry", part: "adjective", meaning: "wanting to eat food", example: "I am hungry. Let's have lunch!", tip: "Wanting to drink = thirsty." },
      { id: "u6-w6", word: "delicious", part: "adjective", meaning: "tasting very, very good", example: "This soup is delicious!", tip: "A nice compliment when someone cooks for you." },
      { id: "u6-w7", word: "please", part: "polite word", meaning: "a polite word you add when asking for something", example: "One tea with milk, please.", tip: "Put 'please' at the end or start of your request." },
      { id: "u6-w8", word: "thank you", part: "polite phrase", meaning: "what you say when someone gives or helps you", example: "Thank you for the lunch!", tip: "Reply with: 'You're welcome!'" }
    ],
    grammar: {
      title: "A / An / Some & Polite Requests",
      summary: "Learn when to use 'a', 'an', or 'some' with food and drinks.",
      points: [
        {
          heading: "A, An, and Some",
          explanation: "Use 'a' before a consonant sound (a banana). Use 'an' before a vowel sound a/e/i/o/u (an egg). Use 'some' for plural foods or liquids/uncountable foods.",
          pattern: "a + consonant  •  an + vowel  •  some + plural / water, rice, bread",
          examples: ["I have a sandwich and an orange.", "We need some apples and some milk.", "Would you like some rice?"]
        },
        {
          heading: "Ordering Politely: 'I would like...'",
          explanation: "'I would like...' (I'd like...) is much more polite than 'I want...'.",
          pattern: "I would like + food/drink, please.  |  Can I have ...?",
          examples: ["I would like a hot tea, please.", "Can I have a glass of water, please?", "I'd like the chicken soup, please."]
        }
      ],
      mistakes: [
        { wrong: "I want a bread.", right: "I would like some bread, please.", why: "'Bread' is uncountable, so use 'some bread' (not 'a bread')." },
        { wrong: "She has a apple.", right: "She has an apple.", why: "'Apple' starts with a vowel sound, so use 'an'." }
      ]
    },
    reading: {
      title: "Lunch at the Sunny Café",
      text: [
        "At 12:30, Omar is hungry, so he walks into the Sunny Café.",
        "The café smells like fresh coffee and warm bread.",
        "A friendly waiter smiles and asks, 'Hello! What would you like today?'",
        "Omar says, 'I would like a cheese sandwich, some tomato soup, and an apple, please.'",
        "The food arrives quickly. Everything is hot and delicious. Omar says, 'Thank you!'"
      ],
      questions: [
        { q: "Why does Omar go to the Sunny Café?", options: ["He is tired", "He is hungry", "He works there"], answer: 1, why: "The story says: 'At 12:30, Omar is hungry, so he walks into the Sunny Café.'" },
        { q: "What fruit does Omar order?", options: ["A banana", "An orange", "An apple"], answer: 2, why: "Omar asks for 'a cheese sandwich, some tomato soup, and an apple'." }
      ]
    },
    speaking: {
      title: "Ordering at a Café",
      scene: "You are ordering lunch at a small café.",
      dialogue: [
        { speaker: "Server", line: "Hello! Welcome. What would you like today?" },
        { speaker: "You", line: "Hi! Can I have a chicken sandwich, please?" },
        { speaker: "Server", line: "Sure. Would you like anything to drink?" },
        { speaker: "You", line: "Yes, I'd like a cup of green tea and some water, please." },
        { speaker: "Server", line: "No problem. That will be nine dollars." },
        { speaker: "You", line: "Here you go. Thank you very much!" }
      ],
      soloPrompts: ["I am hungry. I would like ________ and ________, please.", "My favorite food is ________. It is delicious!"]
    },
    quiz: [
      { q: "Choose the right word: 'I eat _____ egg every morning.'", options: ["a", "an", "some"], answer: 1, why: "'Egg' starts with an 'e' vowel sound, so use 'an'." },
      { q: "Choose the right phrase: 'Please give me _____ water.'", options: ["a", "an", "some"], answer: 2, why: "'Water' is a liquid (uncountable), so use 'some water'." },
      { q: "Which is the most polite way to order at a restaurant?", options: ["Give me coffee.", "I would like a coffee, please.", "I need coffee now."], answer: 1, why: "'I would like ..., please' is warm and polite." },
      { q: "Which word means 'wanting to eat'?", options: ["delicious", "hungry", "thirsty"], answer: 1, why: "'Hungry' means you want food." },
      { q: "Complete: 'Can I have _____ banana and _____ juice?'", options: ["a / some", "an / a", "some / an"], answer: 0, why: "One banana = 'a banana'; liquid juice = 'some juice'." }
    ]
  },
  {
    id: "unit-7",
    number: 7,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "Home, Places & Directions",
    subtitle: "Describe rooms, places in town, and where things are",
    goal: "Use 'there is / there are' and simple position words (in, on, under, next to).",
    minutes: 15,
    words: [
      { id: "u7-w1", word: "kitchen", part: "noun", meaning: "the room where you cook food", example: "There is a big table in the kitchen.", tip: "Other rooms: bedroom, bathroom, living room." },
      { id: "u7-w2", word: "table", part: "noun", meaning: "furniture with a flat top and legs", example: "My keys are on the table.", tip: "Say 'on the table' (touching the top)." },
      { id: "u7-w3", word: "park", part: "noun", meaning: "an outdoor green place with trees and grass", example: "There is a quiet park near my house.", tip: "Also a verb: 'park a car'." },
      { id: "u7-w4", word: "station", part: "noun", meaning: "a place where trains or buses stop", example: "The train station is on Main Street.", tip: "Train station, bus station, subway station." },
      { id: "u7-w5", word: "near", part: "preposition", meaning: "a short distance away; close to", example: "The shop is near the school.", tip: "Opposite: far from." },
      { id: "u7-w6", word: "next to", part: "preposition", meaning: "right beside something", example: "The bank is next to the bakery.", tip: "Do not forget 'to': 'next to'." },
      { id: "u7-w7", word: "left", part: "direction", meaning: "the side opposite right", example: "Turn left at the traffic light.", tip: "Say: 'on the left' or 'turn left'." },
      { id: "u7-w8", word: "right", part: "direction", meaning: "the side opposite left (also means 'correct')", example: "The bus stop is on your right.", tip: "Say: 'Go straight, then turn right.'" }
    ],
    grammar: {
      title: "There is / There are & Place Words",
      summary: "Say what exists in a room or town, and tell where it is.",
      points: [
        {
          heading: "There is (1) vs. There are (2+)",
          explanation: "Use 'There is' for one thing or an uncountable thing. Use 'There are' for two or more things.",
          pattern: "There is a/an + 1 thing  |  There are + 2 or more things",
          examples: ["There is a lamp on my desk.", "There are two chairs in the room.", "Is there a bank near here? — Yes, there is."]
        },
        {
          heading: "In, On, Under, Next to",
          explanation: "Use short place words to show exact position.",
          pattern: "in (inside) • on (on top) • under (below) • next to (beside)",
          examples: ["The book is in my bag.", "The phone is on the bed.", "My shoes are under the chair."]
        }
      ],
      mistakes: [
        { wrong: "There is three books on the desk.", right: "There are three books on the desk.", why: "'Three books' is plural, so use 'There are'." },
        { wrong: "The café is next the park.", right: "The café is next to the park.", why: "Always keep 'to' after 'next': 'next to'." }
      ]
    },
    reading: {
      title: "My Small Apartment",
      text: [
        "I live in a small, bright apartment on Green Street.",
        "There is one bedroom, one bathroom, and a cozy kitchen.",
        "In the bedroom, there is a soft bed and a wooden desk next to the window.",
        "There are three green plants on the windowsill.",
        "Outside, there is a supermarket across the street and a bus stop right in front of my building."
      ],
      questions: [
        { q: "Where are the three green plants?", options: ["Under the bed", "In the kitchen", "On the windowsill"], answer: 2, why: "The story says: 'There are three green plants on the windowsill.'" },
        { q: "What is in front of the building?", options: ["A train station", "A bus stop", "A park"], answer: 1, why: "The story says there is 'a bus stop right in front of my building'." }
      ]
    },
    speaking: {
      title: "Asking for Directions",
      scene: "You are looking for the train station.",
      dialogue: [
        { speaker: "You", line: "Excuse me, is there a train station near here?" },
        { speaker: "Local", line: "Yes, there is. It is about five minutes away." },
        { speaker: "You", line: "Thank you! How do I get there?" },
        { speaker: "Local", line: "Go straight down this street, then turn left at the park." },
        { speaker: "Local", line: "The station is next to the post office, on your right." },
        { speaker: "You", line: "Got it. Go straight, turn left, and it's on the right. Thanks!" }
      ],
      soloPrompts: ["In my room, there is a ________ and there are ________.", "My favorite place near my home is ________. It is next to ________."]
    },
    quiz: [
      { q: "Complete: '_____ a blue notebook on the table.'", options: ["There is", "There are", "They are"], answer: 0, why: "Use 'There is' for one object ('a blue notebook')." },
      { q: "Complete: '_____ many trees in the park.'", options: ["There is", "There are", "It is"], answer: 1, why: "'Many trees' is plural, so use 'There are'." },
      { q: "Complete: 'My cat sleeps _____ the bed.' (below the bed)", options: ["on", "under", "next"], answer: 1, why: "'Under' means below something." },
      { q: "Which phrase is correct?", options: ["next to the bank", "next the bank", "next on the bank"], answer: 0, why: "Always say 'next to'." },
      { q: "Where do you usually cook dinner?", options: ["in the kitchen", "in the station", "on the bus stop"], answer: 0, why: "You cook food in the kitchen." }
    ]
  },
  {
    id: "unit-8",
    number: 8,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "Things Happening Now",
    subtitle: "Describe what you and others are doing right now",
    goal: "Use 'am / is / are + verb-ing' (Present Continuous) and talk about weather.",
    minutes: 15,
    words: [
      { id: "u8-w1", word: "right now", part: "time phrase", meaning: "at this exact moment", example: "I am reading English right now.", tip: "Use with am/is/are + -ing." },
      { id: "u8-w2", word: "cooking", part: "verb (-ing)", meaning: "making food ready to eat", example: "Dad is cooking rice in the kitchen.", tip: "Base verb: cook." },
      { id: "u8-w3", word: "walking", part: "verb (-ing)", meaning: "moving on foot step by step", example: "They are walking in the park.", tip: "Base verb: walk." },
      { id: "u8-w4", word: "listening", part: "verb (-ing)", meaning: "paying attention with your ears", example: "She is listening to music.", tip: "Always use 'to' after listen: 'listening to music'." },
      { id: "u8-w5", word: "writing", part: "verb (-ing)", meaning: "putting words on paper or a screen", example: "I am writing a short message.", tip: "Drop the silent 'e' before -ing: write → writing." },
      { id: "u8-w6", word: "raining", part: "verb (-ing)", meaning: "water falling from the sky", example: "Look outside! It is raining.", tip: "Always use 'It' for weather: 'It is raining.'" },
      { id: "u8-w7", word: "sunny", part: "adjective", meaning: "bright with warm sun in the sky", example: "It is sunny and warm today.", tip: "Other weather words: cloudy, windy, cold." },
      { id: "u8-w8", word: "weekend", part: "noun", meaning: "Saturday and Sunday", example: "What are you doing this weekend?", tip: "Monday–Friday = weekdays." }
    ],
    grammar: {
      title: "Present Continuous: am / is / are + -ing",
      summary: "Use this form for actions happening right now as you speak.",
      points: [
        {
          heading: "How to Build It",
          explanation: "Never forget 'am / is / are' before the -ing verb.",
          pattern: "Subject + am/is/are + verb-ing",
          examples: ["I am studying English right now.", "She is drinking warm tea.", "They are watching a movie."]
        },
        {
          heading: "Now vs. Every Day",
          explanation: "Use Present Simple (I work) for daily habits. Use Present Continuous (I am working) for right now.",
          pattern: "Every day: I walk to work.  |  Right now: I am walking to work.",
          examples: ["He usually drinks coffee, but today he is drinking tea.", "Are you working right now? — No, I'm resting."]
        }
      ],
      mistakes: [
        { wrong: "I reading a book now.", right: "I am reading a book now.", why: "You must include 'am', 'is', or 'are' before an -ing verb." },
        { wrong: "She is listening music.", right: "She is listening to music.", why: "Always put 'to' between 'listen' and what you hear." }
      ]
    },
    reading: {
      title: "A Rainy Saturday",
      text: [
        "It is Saturday morning, and it is raining outside.",
        "Everyone in Maya's house is relaxing indoors.",
        "Maya is sitting by the window and writing in her English notebook.",
        "Her brother is listening to a podcast while he cleans his room.",
        "In the kitchen, their mother is cooking vegetable soup, and the whole house smells wonderful."
      ],
      questions: [
        { q: "What is the weather like on Saturday?", options: ["It is sunny", "It is raining", "It is snowing"], answer: 1, why: "The story begins: 'it is raining outside.'" },
        { q: "What is Maya doing by the window?", options: ["Cooking soup", "Cleaning her room", "Writing in her English notebook"], answer: 2, why: "Maya is 'writing in her English notebook'." }
      ]
    },
    speaking: {
      title: "What Are You Doing Right Now?",
      scene: "A quick phone call between two friends.",
      dialogue: [
        { speaker: "Leo", line: "Hi Maya! What are you doing right now?" },
        { speaker: "Maya", line: "Hey Leo! I am sitting at my desk and studying English." },
        { speaker: "Leo", line: "Nice! Is it raining over there?" },
        { speaker: "Maya", line: "Yes, it is raining hard. What are you doing?" },
        { speaker: "Leo", line: "I am making lunch and listening to music." },
        { speaker: "Maya", line: "Sounds peaceful! Let's talk again later." }
      ],
      soloPrompts: ["Right now, I am ________ and ________.", "Today the weather is ________."]
    },
    quiz: [
      { q: "Complete: 'Look! The kids _____ in the yard.'", options: ["play", "are playing", "is playing"], answer: 1, why: "'Look!' shows it is happening now, and 'the kids' = they → 'are playing'." },
      { q: "Complete: 'I _____ to my teacher.'", options: ["am listening", "listening", "am listen"], answer: 0, why: "Use 'am' + '-ing': 'am listening'." },
      { q: "Which sentence talks about RIGHT NOW?", options: ["She cooks every night.", "She is cooking dinner now.", "She has a kitchen."], answer: 1, why: "'is cooking ... now' describes an action happening at this moment." },
      { q: "Complete: 'It is _____ outside. Take an umbrella!'", options: ["sunny", "raining", "writing"], answer: 1, why: "You need an umbrella when it is raining." },
      { q: "Choose the correct spelling of 'write' + '-ing':", options: ["writeing", "writing", "writting"], answer: 1, why: "Drop the final 'e' before adding '-ing': writing." }
    ]
  },
  {
    id: "unit-9",
    number: 9,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "Yesterday & Past Stories",
    subtitle: "Talk about yesterday, last week, and past trips",
    goal: "Use the Past Simple (was/were, -ed verbs, and common irregular verbs).",
    minutes: 15,
    words: [
      { id: "u9-w1", word: "yesterday", part: "time word", meaning: "the day before today", example: "Yesterday, I visited my grandmother.", tip: "Always use past tense with 'yesterday'." },
      { id: "u9-w2", word: "last week", part: "time phrase", meaning: "the week before this week", example: "We went to a museum last week.", tip: "Also: last night, last month, last year." },
      { id: "u9-w3", word: "went", part: "past verb (go)", meaning: "past form of 'go'", example: "I went to the beach on Sunday.", tip: "Present: go → Past: went." },
      { id: "u9-w4", word: "saw", part: "past verb (see)", meaning: "past form of 'see'", example: "She saw a cute dog in the park.", tip: "Present: see → Past: saw." },
      { id: "u9-w5", word: "ate", part: "past verb (eat)", meaning: "past form of 'eat'", example: "We ate fresh fruit for dessert.", tip: "Present: eat → Past: ate." },
      { id: "u9-w6", word: "bought", part: "past verb (buy)", meaning: "past form of 'buy' (paid money for something)", example: "He bought a new notebook yesterday.", tip: "Present: buy → Past: bought." },
      { id: "u9-w7", word: "enjoyed", part: "past verb (enjoy)", meaning: "liked something and had a good time", example: "I really enjoyed the movie!", tip: "Regular past verb: enjoy + -ed = enjoyed." },
      { id: "u9-w8", word: "fun", part: "noun / adj", meaning: "enjoyable and making you smile", example: "The trip was so much fun.", tip: "Say: 'It was fun' or 'Have fun!'" }
    ],
    grammar: {
      title: "Past Simple: Talking About Finished Time",
      summary: "Use the Past Simple for things that already happened and finished.",
      points: [
        {
          heading: "Was / Were (Past of am / is / are)",
          explanation: "Use 'was' for I, he, she, it. Use 'were' for you, we, they.",
          pattern: "I/He/She/It was  |  You/We/They were",
          examples: ["I was very busy yesterday.", "They were happy at the party.", "Was the weather nice? — Yes, it was!"]
        },
        {
          heading: "Regular (-ed) & Irregular Verbs + Didn't",
          explanation: "Many verbs add -ed (walked, played, cooked). Some common verbs change completely (go → went, eat → ate). In negatives/questions with 'did / didn't', use the base verb!",
          pattern: "I walked / I went  |  I didn't walk / I didn't go  |  Did you go?",
          examples: ["I watched a great film last night.", "She went to the store and bought milk.", "Did you eat lunch? — Yes, I ate at noon."]
        }
      ],
      mistakes: [
        { wrong: "I didn't went to work yesterday.", right: "I didn't go to work yesterday.", why: "After 'didn't', always return to the base verb ('go', not 'went')." },
        { wrong: "We was at home last night.", right: "We were at home last night.", why: "Use 'were' with 'we', 'you', and 'they'." }
      ]
    },
    reading: {
      title: "A Fun Day at the Beach",
      text: [
        "Last Sunday, Noah and his friend Sara went to the beach.",
        "The sky was clear, and the ocean was bright blue.",
        "In the morning, they walked along the sand and saw many colorful shells.",
        "At noon, they bought cold drinks and ate sandwiches under a big umbrella.",
        "They didn't stay too late, because they were tired, but they really enjoyed the day!"
      ],
      questions: [
        { q: "When did Noah and Sara go to the beach?", options: ["Yesterday night", "Last Sunday", "Next Monday"], answer: 1, why: "The story starts: 'Last Sunday, Noah and his friend Sara went to the beach.'" },
        { q: "What did they buy at noon?", options: ["Colorful shells", "A big umbrella", "Cold drinks"], answer: 2, why: "They 'bought cold drinks and ate sandwiches'." }
      ]
    },
    speaking: {
      title: "How Was Your Weekend?",
      scene: "Two friends catch up on Monday morning.",
      dialogue: [
        { speaker: "Sara", line: "Hi! How was your weekend?" },
        { speaker: "Maya", line: "It was great! On Saturday, I went to the park with my family." },
        { speaker: "Sara", line: "That sounds fun! What did you do there?" },
        { speaker: "Maya", line: "We walked around, took photos, and ate ice cream." },
        { speaker: "Sara", line: "Did you study English on Sunday?" },
        { speaker: "Maya", line: "Yes, I did! I read a short story in the evening." }
      ],
      soloPrompts: ["Yesterday, I ________ and I ________.", "Last weekend was ________ because I ________."]
    },
    quiz: [
      { q: "Complete: 'Yesterday, I _____ to the market.'", options: ["go", "went", "goed"], answer: 1, why: "'Go' is irregular: the past form is 'went'." },
      { q: "Complete: 'They _____ at the café an hour ago.'", options: ["was", "were", "are"], answer: 1, why: "Use 'were' with 'they' in the past." },
      { q: "Complete: 'Did you _____ breakfast this morning?'", options: ["eat", "ate", "eating"], answer: 0, why: "After 'Did', use the base verb 'eat'." },
      { q: "Complete: 'She _____ a warm sweater last week.'", options: ["buy", "buys", "bought"], answer: 2, why: "'Last week' is past; the past of 'buy' is 'bought'." },
      { q: "Which sentence is correct?", options: ["He didn't watch TV last night.", "He didn't watched TV last night.", "He no watched TV last night."], answer: 0, why: "Use 'didn't' + base verb ('watch')." }
    ]
  },
  {
    id: "unit-10",
    number: 10,
    level: "beginner",
    levelLabel: "Beginner (A1)",
    title: "Shopping, Plans & Abilities",
    subtitle: "Ask prices, talk about what you can do, and share future plans",
    goal: "Use 'can / can't' and 'be going to' for your future plans.",
    minutes: 15,
    words: [
      { id: "u10-w1", word: "tomorrow", part: "time word", meaning: "the day after today", example: "I am going to study again tomorrow.", tip: "Use future forms with 'tomorrow'." },
      { id: "u10-w2", word: "next month", part: "time phrase", meaning: "the month after this month", example: "She is going to visit her aunt next month.", tip: "Also: next week, next year." },
      { id: "u10-w3", word: "price", part: "noun", meaning: "how much money something costs", example: "Excuse me, what is the price of this shirt?", tip: "Common question: 'How much is this?'" },
      { id: "u10-w4", word: "cheap", part: "adjective", meaning: "not costing much money; low price", example: "This notebook is very cheap.", tip: "Opposite: expensive." },
      { id: "u10-w5", word: "shirt", part: "noun", meaning: "clothing you wear on the top part of your body", example: "I like that blue shirt.", tip: "Other clothes: jacket, shoes, dress, pants." },
      { id: "u10-w6", word: "cook", part: "verb", meaning: "to make food using heat", example: "I can cook simple pasta.", tip: "Noun for person: a cook / chef." },
      { id: "u10-w7", word: "travel", part: "verb", meaning: "to go from one city or country to another", example: "We are going to travel by train.", tip: "Say: 'travel by train / bus / plane'." },
      { id: "u10-w8", word: "practice", part: "verb / noun", meaning: "to do something again and again to get better", example: "If you practice every day, you will improve!", tip: "Great habit: 15 minutes of practice every day." }
    ],
    grammar: {
      title: "Can / Can't & Going to (Future Plans)",
      summary: "Say what you know how to do, and share plans for tomorrow or next week.",
      points: [
        {
          heading: "Can and Can't (Ability & Requests)",
          explanation: "'Can' stays the same for everyone (I can, she can, they can). Always use a base verb after it.",
          pattern: "Subject + can / can't + base verb  |  Can I/you ...?",
          examples: ["I can speak a little English now!", "He can't swim, so he stays near the pool.", "Can I try on this medium shirt?"]
        },
        {
          heading: "Be Going To (Future Plans)",
          explanation: "Use 'am/is/are + going to + verb' when you already decided a plan.",
          pattern: "Subject + am/is/are + going to + base verb",
          examples: ["I am going to read a book tonight.", "She is going to buy new shoes tomorrow.", "Are you going to practice English this weekend?"]
        }
      ],
      mistakes: [
        { wrong: "She cans speak English.", right: "She can speak English.", why: "Never add -s to 'can'." },
        { wrong: "I going to visit my friend.", right: "I am going to visit my friend.", why: "Always include 'am / is / are' before 'going to'." }
      ]
    },
    reading: {
      title: "Plans for Next Weekend",
      text: [
        "Next weekend is going to be exciting for Maya.",
        "On Saturday morning, she is going to go shopping for a light blue shirt.",
        "She wants something nice and comfortable, and not too expensive.",
        "In the afternoon, Maya is going to cook dinner for her friends. She can make great soup and salad!",
        "On Sunday, she is going to rest, listen to English stories, and plan her study for next week."
      ],
      questions: [
        { q: "What color shirt is Maya going to look for?", options: ["Bright red", "Light blue", "Dark green"], answer: 1, why: "The story says: 'she is going to go shopping for a light blue shirt.'" },
        { q: "What can Maya make well for dinner?", options: ["Pizza and cake", "Soup and salad", "Fish and rice"], answer: 1, why: "The story says: 'She can make great soup and salad!'" }
      ]
    },
    speaking: {
      title: "In a Clothing Shop",
      scene: "You want to buy a shirt in a store.",
      dialogue: [
        { speaker: "Clerk", line: "Hello! Can I help you?" },
        { speaker: "You", line: "Yes, please. How much is this blue shirt?" },
        { speaker: "Clerk", line: "It is twenty dollars. It's on sale today." },
        { speaker: "You", line: "That's a good price! Can I try it on?" },
        { speaker: "Clerk", line: "Of course. The fitting room is right over there." },
        { speaker: "You", line: "Thank you! I'm going to buy it." }
      ],
      soloPrompts: ["I can ________ very well, and I can also ________.", "Tomorrow, I am going to ________."]
    },
    quiz: [
      { q: "Complete: 'My brother _____ drive a car.'", options: ["can", "cans", "is can"], answer: 0, why: "Never add -s or 'is' to 'can'." },
      { q: "Complete: 'We _____ going to visit London next month.'", options: ["am", "is", "are"], answer: 2, why: "Use 'are' with 'we'." },
      { q: "How do you ask the price of something?", options: ["How many is this?", "How much is this?", "How big is this?"], answer: 1, why: "Ask 'How much is this?' for prices." },
      { q: "Which word is the opposite of 'cheap'?", options: ["expensive", "easy", "tomorrow"], answer: 0, why: "'Expensive' means costing a lot of money." },
      { q: "Complete: 'I am going to _____ English every day!'", options: ["practice", "practiced", "practicing"], answer: 0, why: "Use the base verb after 'going to'." }
    ]
  }
];
