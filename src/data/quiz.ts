import type { QuizQuestion } from '../types'

export const CATEGORY_LABELS = {
  comfort: 'Conversational comfort',
  idioms: 'Idioms & figurative language',
  everyday: 'Everyday English usage',
} as const

export const ONBOARDING_QUESTIONS: QuizQuestion[] = [
  {
    id: 'c1',
    category: 'comfort',
    prompt: 'How comfortable are you starting a conversation with someone new in English?',
    helper: 'Think about a first hello, not a prepared speech.',
    options: [
      { id: 'c1a', label: 'I usually wait for the other person to begin.', score: 1 },
      { id: 'c1b', label: 'I can start if I have a simple question ready.', score: 2 },
      { id: 'c1c', label: 'I can open with a greeting and a follow-up.', score: 3 },
      { id: 'c1d', label: 'I enjoy opening conversations and keeping them going.', score: 4 },
    ],
  },
  {
    id: 'c2',
    category: 'comfort',
    prompt: 'When a conversation moves quickly, what usually happens?',
    options: [
      { id: 'c2a', label: 'I lose the thread and go quiet.', score: 1 },
      { id: 'c2b', label: 'I catch the main idea and ask people to repeat.', score: 2 },
      { id: 'c2c', label: 'I follow most of it and add short comments.', score: 3 },
      { id: 'c2d', label: 'I keep up, joke a little, and ask natural questions.', score: 4 },
    ],
  },
  {
    id: 'c3',
    category: 'comfort',
    prompt: 'How often do you speak English with real people, not just apps or textbooks?',
    options: [
      { id: 'c3a', label: 'Almost never.', score: 1 },
      { id: 'c3b', label: 'A few times a month.', score: 2 },
      { id: 'c3c', label: 'Most weeks.', score: 3 },
      { id: 'c3d', label: 'Several times a week.', score: 4 },
    ],
  },
  {
    id: 'i1',
    category: 'idioms',
    prompt: 'A friend says, “Let’s break the ice.” What do they want to do?',
    options: [
      { id: 'i1a', label: 'End the conversation quickly.', score: 0 },
      { id: 'i1b', label: 'Make the first moments of talking feel easier.', score: 4 },
      { id: 'i1c', label: 'Complain about the weather.', score: 0 },
      { id: 'i1d', label: 'Practice a grammar rule.', score: 1 },
    ],
  },
  {
    id: 'i2',
    category: 'idioms',
    prompt: '“That exam was a piece of cake” means the exam was…',
    options: [
      { id: 'i2a', label: 'Delicious.', score: 0 },
      { id: 'i2b', label: 'Very difficult.', score: 0 },
      { id: 'i2c', label: 'Easy.', score: 4 },
      { id: 'i2d', label: 'Cancelled.', score: 0 },
    ],
  },
  {
    id: 'i3',
    category: 'idioms',
    prompt: 'If someone is “under the weather,” they are…',
    options: [
      { id: 'i3a', label: 'Standing outside in the rain.', score: 0 },
      { id: 'i3b', label: 'Feeling a little sick.', score: 4 },
      { id: 'i3c', label: 'Very happy.', score: 0 },
      { id: 'i3d', label: 'Checking the forecast.', score: 1 },
    ],
  },
  {
    id: 'e1',
    category: 'everyday',
    prompt: 'Someone says, “How’s it going?” Which reply sounds most natural?',
    options: [
      { id: 'e1a', label: 'It is going to the store.', score: 0 },
      { id: 'e1b', label: 'Pretty good, thanks. How about you?', score: 4 },
      { id: 'e1c', label: 'I am going fine yesterday.', score: 1 },
      { id: 'e1d', label: 'The going is acceptable.', score: 0 },
    ],
  },
  {
    id: 'e2',
    category: 'everyday',
    prompt: '“Could you give me a hand?” is a friendly way to ask someone to…',
    options: [
      { id: 'e2a', label: 'Shake hands.', score: 0 },
      { id: 'e2b', label: 'Help you.', score: 4 },
      { id: 'e2c', label: 'Wave goodbye.', score: 0 },
      { id: 'e2d', label: 'Lend you a glove.', score: 1 },
    ],
  },
  {
    id: 'e3',
    category: 'everyday',
    prompt: 'You want to continue a chat after a short pause. Which line works best?',
    options: [
      { id: 'e3a', label: 'Speak more, please, immediately.', score: 1 },
      { id: 'e3b', label: 'So, what have you been up to lately?', score: 4 },
      { id: 'e3c', label: 'The silence is now complete.', score: 0 },
      { id: 'e3d', label: 'I will ask one question from my list.', score: 2 },
    ],
  },
]

export const CHECKIN_QUESTIONS: QuizQuestion[] = [
  {
    id: 'p1',
    category: 'comfort',
    prompt: 'This week, how easy was it to keep a conversation going for a few minutes?',
    options: [
      { id: 'p1a', label: 'Still quite hard.', score: 1 },
      { id: 'p1b', label: 'Possible with prepared questions.', score: 2 },
      { id: 'p1c', label: 'Mostly comfortable.', score: 3 },
      { id: 'p1d', label: 'Natural and relaxed.', score: 4 },
    ],
  },
  {
    id: 'p2',
    category: 'idioms',
    prompt: '“Let’s catch up this weekend” usually means…',
    options: [
      { id: 'p2a', label: 'Run faster than someone.', score: 0 },
      { id: 'p2b', label: 'Meet and talk about recent news.', score: 4 },
      { id: 'p2c', label: 'Finish homework.', score: 0 },
      { id: 'p2d', label: 'Cancel plans.', score: 0 },
    ],
  },
  {
    id: 'p3',
    category: 'idioms',
    prompt: 'If two people are “on the same page,” they…',
    options: [
      { id: 'p3a', label: 'Are reading the same book.', score: 1 },
      { id: 'p3b', label: 'Understand and agree with each other.', score: 4 },
      { id: 'p3c', label: 'Work in a library.', score: 0 },
      { id: 'p3d', label: 'Need more time.', score: 0 },
    ],
  },
  {
    id: 'p4',
    category: 'everyday',
    prompt: 'A coworker says, “I’ll hang out after work if you’re free.” They are suggesting…',
    options: [
      { id: 'p4a', label: 'A casual social plan.', score: 4 },
      { id: 'p4b', label: 'Overtime at the office.', score: 0 },
      { id: 'p4c', label: 'A formal meeting.', score: 0 },
      { id: 'p4d', label: 'That they are tired.', score: 1 },
    ],
  },
  {
    id: 'p5',
    category: 'everyday',
    prompt: 'Which follow-up keeps a story going in a friendly way?',
    options: [
      { id: 'p5a', label: 'That is all.', score: 0 },
      { id: 'p5b', label: 'Wait, what happened next?', score: 4 },
      { id: 'p5c', label: 'Please stop talking.', score: 0 },
      { id: 'p5d', label: 'I already know this.', score: 1 },
    ],
  },
]
