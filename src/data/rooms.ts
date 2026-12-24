import type { DropInRoom, TalkingPointSet } from '../types'

const WEEKDAY_TOPICS: { title: string; topic: string; description: string; interests: string[] }[][] = [
  [
    {
      title: 'Sunday reset',
      topic: 'How was your week, really?',
      description: 'A gentle Sunday room for weekend stories, rest, and the week ahead.',
      interests: ['Daily life', 'Culture & traditions'],
    },
    {
      title: 'Food memories',
      topic: 'A dish that tastes like home',
      description: 'Share a recipe, a family table, or the snack you miss most.',
      interests: ['Food & cooking', 'Culture & traditions'],
    },
    {
      title: 'Easy evening chat',
      topic: 'Small talk that feels natural',
      description: 'Practice greetings, follow-up questions, and relaxed goodbyes.',
      interests: ['Daily life', 'Movies & TV'],
    },
  ],
  [
    {
      title: 'Monday momentum',
      topic: 'Plans, goals, and Monday energy',
      description: 'Talk about the week ahead without sounding like a status report.',
      interests: ['Work & careers', 'Daily life'],
    },
    {
      title: 'Travel daydreams',
      topic: 'A place you want to visit',
      description: 'Describe cities, food, and the people you hope to meet.',
      interests: ['Travel', 'Culture & traditions'],
    },
    {
      title: 'After-work unwind',
      topic: 'What helps you switch off',
      description: 'Hobbies, walks, music, and the small rituals that close a workday.',
      interests: ['Music', 'Daily life'],
    },
  ],
  [
    {
      title: 'Work small talk',
      topic: 'Meetings, teammates, and office English',
      description: 'Practice the phrases people actually use before a call starts.',
      interests: ['Work & careers', 'Technology'],
    },
    {
      title: 'Screen time',
      topic: 'A show, film, or video you recommend',
      description: 'Retell a scene, share an opinion, and ask what others watched.',
      interests: ['Movies & TV', 'Culture & traditions'],
    },
    {
      title: 'Kitchen table English',
      topic: 'Cooking, groceries, and favorite meals',
      description: 'Talk through a simple recipe and the stories around it.',
      interests: ['Food & cooking', 'Daily life'],
    },
  ],
  [
    {
      title: 'Midweek check-in',
      topic: 'Wins, worries, and tiny victories',
      description: 'A supportive room for honest updates and encouraging questions.',
      interests: ['Daily life', 'Work & careers'],
    },
    {
      title: 'Music & mood',
      topic: 'A song that matches your week',
      description: 'Describe lyrics, memories, and why a song stays with you.',
      interests: ['Music', 'Culture & traditions'],
    },
    {
      title: 'City vs hometown',
      topic: 'Where you live now and where you grew up',
      description: 'Compare streets, weather, food, and the feeling of belonging.',
      interests: ['Travel', 'Daily life'],
    },
  ],
  [
    {
      title: 'Thursday stories',
      topic: 'A moment that made you laugh',
      description: 'Practice humor, timing, and reacting to someone else’s story.',
      interests: ['Daily life', 'Movies & TV'],
    },
    {
      title: 'Tech in real life',
      topic: 'Apps, habits, and digital manners',
      description: 'Talk about phones, remote work, and how people stay in touch.',
      interests: ['Technology', 'Daily life'],
    },
    {
      title: 'Book & idea club',
      topic: 'Something you learned recently',
      description: 'Share an article, podcast, or idea in simple, clear English.',
      interests: ['Books', 'Culture & traditions'],
    },
  ],
  [
    {
      title: 'Friday plans',
      topic: 'Weekend ideas and invitations',
      description: 'Practice suggesting plans, accepting, and politely saying no.',
      interests: ['Daily life', 'Food & cooking'],
    },
    {
      title: 'Sports & play',
      topic: 'Games you watch or play',
      description: 'Talk about teams, exercise, and friendly competition.',
      interests: ['Sports', 'Daily life'],
    },
    {
      title: 'Culture swap',
      topic: 'A tradition from your country',
      description: 'Explain a holiday, greeting, or family custom to peers abroad.',
      interests: ['Culture & traditions', 'Travel'],
    },
  ],
  [
    {
      title: 'Saturday market',
      topic: 'Shopping, bargains, and street food',
      description: 'Describe a busy market and the conversations that happen there.',
      interests: ['Food & cooking', 'Travel'],
    },
    {
      title: 'Friendship English',
      topic: 'How you stay close to people',
      description: 'Talk about catching up, making plans, and checking in.',
      interests: ['Daily life', 'Culture & traditions'],
    },
    {
      title: 'Open topic circle',
      topic: 'Anything you want to practice',
      description: 'A flexible Saturday room with prompts if the group needs them.',
      interests: ['Daily life', 'Movies & TV'],
    },
  ],
]

const LEVELS: DropInRoom['level'][] = ['High Beginner', 'Intermediate', 'Advanced']
const HOURS = [8, 13, 19]
const HOSTS = ['Maya Chen', 'Luis Ortega', 'Amina Yusuf']

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function dateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function weekKey(date: Date): string {
  const copy = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const day = copy.getUTCDay() || 7
  copy.setUTCDate(copy.getUTCDate() + 4 - day)
  const yearStart = new Date(Date.UTC(copy.getUTCFullYear(), 0, 1))
  const week = Math.ceil(((copy.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
  return `${copy.getUTCFullYear()}-W${pad(week)}`
}

function talkingPointsFor(roomId: string, topic: string): TalkingPointSet {
  return {
    roomId,
    phases: [
      {
        id: 'warmup',
        title: 'Warm-Up Icebreakers',
        minutes: 8,
        summary: 'Easy questions that help everyone arrive and say hello.',
        paidOnly: false,
        prompts: [
          {
            id: `${roomId}-w1`,
            text: 'Please introduce yourself: name, city, and one small thing that made you smile today.',
            followUp: 'Ask one person a follow-up question about their answer.',
          },
          {
            id: `${roomId}-w2`,
            text: 'What is the weather like where you are, and what are you wearing or drinking right now?',
            followUp: 'Find one similarity with someone else in the room.',
          },
          {
            id: `${roomId}-w3`,
            text: 'On a scale of 1 to 10, how is your English energy today? Why?',
            followUp: 'Share one goal for this conversation.',
          },
        ],
      },
      {
        id: 'main',
        title: 'Main Topic Prompts',
        minutes: 18,
        summary: `Stay with today’s topic: ${topic}.`,
        paidOnly: false,
        prompts: [
          {
            id: `${roomId}-m1`,
            text: `In two or three sentences, what does “${topic}” make you think of?`,
            followUp: 'Ask: Can you give a real example from your life?',
          },
          {
            id: `${roomId}-m2`,
            text: 'Tell a short story connected to this topic. Keep it under one minute.',
            followUp: 'Listeners: ask “What happened next?” or “How did you feel?”',
          },
          {
            id: `${roomId}-m3`,
            text: 'If a friend asked for advice about this topic, what would you say?',
            followUp: 'Compare advice from two different countries.',
          },
        ],
      },
      {
        id: 'culture',
        title: 'Cultural Exchange Questions',
        minutes: 12,
        summary: 'Notice how customs, humor, and daily habits change across countries.',
        paidOnly: true,
        prompts: [
          {
            id: `${roomId}-c1`,
            text: 'How would people in your country usually talk about this topic?',
            followUp: 'Is it polite, funny, private, or very open?',
          },
          {
            id: `${roomId}-c2`,
            text: 'Share a custom, phrase, or habit that visitors often misunderstand.',
            followUp: 'Ask someone to explain a similar custom from their home.',
          },
          {
            id: `${roomId}-c3`,
            text: 'What is one thing you have learned about another culture from English conversations?',
            followUp: 'Thank the person and repeat the idea in your own words.',
          },
        ],
      },
      {
        id: 'idiom',
        title: 'Idiom Challenge',
        minutes: 7,
        summary: 'Try one natural phrase out loud before you leave the call.',
        paidOnly: true,
        prompts: [
          {
            id: `${roomId}-i1`,
            text: 'Use “break the ice” in a sentence about today’s room.',
            followUp: 'Now ask: What helped you feel more comfortable?',
          },
          {
            id: `${roomId}-i2`,
            text: 'Use “catch up” or “hang out” to make a simple plan with a partner.',
            followUp: 'Practice accepting and suggesting a time.',
          },
          {
            id: `${roomId}-i3`,
            text: 'Close the session with: “It was great to catch up. Let’s stay in touch.”',
            followUp: 'Each person adds one kind goodbye.',
          },
        ],
      },
    ],
  }
}

export function getRoomsForDate(date = new Date()): DropInRoom[] {
  const topics = WEEKDAY_TOPICS[date.getDay()]
  const key = dateKey(date)

  return topics.map((item, index) => {
    const start = new Date(date)
    start.setHours(HOURS[index], 0, 0, 0)
    const id = `${key}-room-${index + 1}`
    return {
      id,
      title: item.title,
      topic: item.topic,
      description: item.description,
      level: LEVELS[index],
      interests: item.interests,
      startsAt: start.toISOString(),
      durationMinutes: 45,
      capacity: 8,
      participantCount: 3 + ((date.getDate() + index) % 5),
      hostName: HOSTS[index],
      defaultLinks: {
        zoom: `https://zoom.us/j/555010${index + 1}${date.getDate()}`,
        meet: `https://meet.google.com/ced-${key.replaceAll('-', '')}-${index + 1}`,
        whereby: `https://whereby.com/connected-${key}-${index + 1}`,
      },
      talkingPoints: talkingPointsFor(id, item.topic),
    }
  })
}

export function getRoomById(roomId: string, date = new Date()): DropInRoom | undefined {
  const today = getRoomsForDate(date)
  const match = today.find((room) => room.id === roomId)
  if (match) return match

  const datePart = roomId.slice(0, 10)
  if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
    const parsed = new Date(`${datePart}T12:00:00`)
    return getRoomsForDate(parsed).find((room) => room.id === roomId)
  }
  return undefined
}
