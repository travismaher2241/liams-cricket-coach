/**
 * Mental coaching content. Everything here is player-facing: calm, short,
 * one idea at a time. The main theme is that getting out is a normal part of
 * cricket, so Liam can play the ball instead of just trying to survive.
 */

export type SessionKind = "training" | "match";

export interface ScheduleSlot {
  id: string;
  /** 0 = Sunday … 6 = Saturday (Melbourne time). */
  day: number;
  /** "HH:MM", 24-hour, Melbourne time. */
  time: string;
  kind: SessionKind;
  /** How long it usually runs, in minutes. Defaults: training 90, game 150. */
  durationMin?: number;
  title: string;
}

export const DEFAULT_SCHEDULE: ScheduleSlot[] = [
  { id: "mon", day: 1, time: "16:00", kind: "training", title: "Training" },
  { id: "wed", day: 3, time: "17:00", kind: "match", title: "Game day" },
  { id: "thu", day: 4, time: "17:15", kind: "training", title: "Senior team training" },
];

export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Minutes before a session that its note starts to show, and minutes after the start it stays. */
export const NOTE_LEAD_MIN = 150;
/** Phone notifications go out when a session is this many minutes away (checked every 30 min). */
export const PUSH_FROM_MIN = 30;
export const PUSH_TO_MIN = 150;
export const NOTE_TAIL_MIN = 30;

export const MIND_WORDS = ["Watch", "Next ball", "Breathe", "See it, hit it", "Have a go", "Fresh"];

export interface Lesson {
  id: string;
  icon: string;
  title: string;
  /** Short screens, shown one at a time. */
  steps: string[];
  /** The line to remember. */
  takeaway: string;
}

export const LESSONS: Lesson[] = [
  {
    id: "ok-to-get-out",
    icon: "🏏",
    title: "It's OK to get out",
    steps: [
      "Every batter gets out. Every single one. It's part of the game, like a goalie letting in a goal.",
      "Don Bradman is the best batter who ever lived. He still got out in 70 of his 80 Test innings.",
      "In his very last Test innings, Bradman was out for 0. People still call him the greatest.",
      "Getting out doesn't mean you let anyone down. Your team wants you to have a go and enjoy it.",
    ],
    takeaway: "Getting out is part of cricket. Having a go is what counts.",
  },
  {
    id: "play-the-ball",
    icon: "👀",
    title: "Play the ball, not the worry",
    steps: [
      "When we worry about getting out, our feet freeze and we just try to survive. That actually makes batting harder.",
      "Batters who score runs are thinking about one thing: the ball.",
      "Watch it out of the bowler's hand. See it, then hit it.",
      "If it's in your zone, back yourself and play your shot. If you get out playing your shot, that's a good out.",
    ],
    takeaway: "See it, hit it. One ball at a time.",
  },
  {
    id: "walk-back",
    icon: "🔄",
    title: "The walk-back reset",
    steps: [
      "When you get out, it's normal to feel flat. Every cricketer does. Here's what the pros do.",
      "Step 1: Take one big breath on the walk back. In through your nose, slowly out through your mouth.",
      "Step 2: Say to yourself, \"Next time.\" That innings is finished. The next one is brand new.",
      "Step 3: Pads off, then cheer on your teammates. Being a great teammate counts just as much.",
      "Later on, think of one thing you did well. There's always something.",
    ],
    takeaway: "Breathe. \"Next time.\" Cheer your mates.",
  },
  {
    id: "hit-for-four",
    icon: "🎯",
    title: "Hit for four or six?",
    steps: [
      "A batter's whole job is to score runs. So when they hit you for four or six, they're just doing their job.",
      "Give them credit for a good shot, then think about what that ball told you: too full, too short, or in their hitting zone.",
      "Bowlers who take wickets are the ones brave enough to keep bowling their best ball.",
      "Next ball: breathe, walk back to your mark, pick your spot, and run in.",
      "Getting hit is a good thing at training. It shows you something to practise, and getting better is the fun part.",
    ],
    takeaway: "That's the batter's job. My job is the next ball.",
  },
  {
    id: "misfields",
    icon: "🧤",
    title: "Misfields happen",
    steps: [
      "A cricket ball is hard, fast and bounces funny on bumpy grass. Fielding is one of the hardest skills in the game.",
      "The difference between fielders isn't who never fumbles. It's how quickly they're ready for the next one.",
      "What great fielders do next: clap their hands, say \"next one\", and get ready again.",
      "Each misfield shows you something to practise. That's a reason to enjoy training, not a reason to feel bad.",
    ],
    takeaway: "Clap, \"next one\", get ready.",
  },
  {
    id: "nerves",
    icon: "🦋",
    title: "Nerves mean you care",
    steps: [
      "Butterflies before batting? That's your body getting ready. It's energy, not a warning.",
      "Top players get nervous too, even in big Test matches. They just let the nerves come along for the ride.",
      "Try saying \"I'm excited\" instead of \"I'm nervous\". It's the same feeling, pointed in a good direction.",
    ],
    takeaway: "Nervous just means I care. That's a good thing.",
  },
  {
    id: "teammates",
    icon: "🤝",
    title: "Your team has your back",
    steps: [
      "Every player in your team has been out heaps of times. Nobody thinks less of you when you get out.",
      "Think about when a teammate gets out. You don't think they let you down. You clap them in.",
      "They feel the same about you. Clap them, and they'll clap you.",
    ],
    takeaway: "We win together, we get out together, we have fun together.",
  },
  {
    id: "between-balls",
    icon: "⏸️",
    title: "Between balls",
    steps: [
      "Every ball is a fresh start. What happened last ball doesn't matter now.",
      "Between balls: step away, tap your bat, and take a breath.",
      "Say your word to yourself, then look up at the bowler.",
      "Watch the ball. That's your only job.",
    ],
    takeaway: "Tap, breathe, my word, watch the ball.",
  },
];

export const LESSON_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l]));

/** Fallback notes before a session, used when Gemini is unavailable. No "fail"/"disappoint" words. */
export const NOTE_FALLBACKS: Record<SessionKind, string[]> = {
  match: [
    "If a batter hits you for four, that's their job. Your job is the next ball. Run in and enjoy it.",
    "If you misfield today, make up for it with energy: back up, chase hard, and want the next one.",
    "Game day! Judge yourself on effort, not the scoreboard. Watch the ball, play your shots and enjoy it.",
    "Your only job today is to watch the ball and have fun with your mates. Whatever happens, you're part of the team.",
    "Every ball is a fresh start. Whatever happened on the last one, the next one doesn't know about it.",
    "Nervous just means you care. Take a big breath, watch the ball, and have a go.",
    "Play the ball, not the worry. If you get out playing your shot, that's a good out.",
  ],
  training: [
    "Training is where getting hit for four or misfielding is a good thing. It shows you what to practise next.",
    "Bowl your best ball today. If it goes for six, work out what it told you and try something on the next one.",
    "Training is the place to try things. Have a go at your shots and see what happens.",
    "Mistakes at training are how you learn. Swing freely, watch the ball and enjoy it.",
    "Today, practise playing your shots with confidence. Getting out in the nets is totally fine.",
    "One focus today: watch the ball right onto the bat. Everything else, just have fun.",
    "You've been working hard. Go and enjoy hitting some balls with your mates.",
  ],
};

export type ToughMoment = "out" | "hit" | "misfield";

export const TOUGH_MOMENTS: { key: ToughMoment; icon: string; label: string }[] = [
  { key: "out", icon: "🏏", label: "I got out" },
  { key: "hit", icon: "🎯", label: "I got hit for 4 or 6" },
  { key: "misfield", icon: "🧤", label: "I misfielded or dropped one" },
];

/**
 * A short perspective: a headline and one or two sentences. Used for the
 * "Remember" card and as the first screen of a tough-moment reset.
 */
export interface Outlook {
  big: string;
  small: string;
}

/**
 * Different ways of looking at a tough moment, so the Mind tab doesn't repeat
 * the same reassurance every time. Each one is a different angle (next ball,
 * learning, controllables, credit to the opponent, effort, response, team).
 * Keep away from "it happens to everyone" style lines: each entry should offer a new angle.
 */
export const OUTLOOKS: Outlook[] = [
  { big: "The next ball doesn't know what happened.", small: "Every ball starts from zero. The bowler resets, the batter resets, the field resets. You get to reset too." },
  { big: "Control what you can control.", small: "You can't control the pitch, the umpire or a great ball. You can control your effort, your attitude and how ready you are for the next one." },
  { big: "Every mistake is information.", small: "A dropped catch tells you something about your hands. Getting bowled tells you something about your feet. Keep the lesson, drop the feeling." },
  { big: "Sometimes the other player wins the moment.", small: "A great ball gets good batters out. A great shot beats good bowling. Give them credit, then get ready for your turn." },
  { big: "Judge yourself on effort, not the scoreboard.", small: "Did you watch the ball, back your shot and run hard? Then you did your job, whatever the numbers say." },
  { big: "How you respond is what people notice.", small: "Anyone looks good when it's going well. The next ball after a bad one is where you show what kind of player you are." },
  { big: "Body language is a skill.", small: "Head up, shoulders back, walk with purpose. It tells the other team nothing, and it tells your own brain you're fine." },
  { big: "One moment isn't the whole game.", small: "A game has hundreds of balls in it. One going wrong is a tiny slice. There's plenty left to make a difference." },
  { big: "Brave beats safe.", small: "Players who are scared of mistakes freeze up. Players who accept them swing freely, bowl their best ball and go hard for the catch." },
  { big: "You've got more than one way to help.", small: "If your batting has a quiet day, a sharp bit of fielding, a good over or a run-out can still change the game." },
  { big: "Keep a short memory.", small: "Notice what happened, let it go, and be switched on for what comes next. The quicker you move on, the better you play." },
  { big: "Tough moments mean you're in the game.", small: "You can only get out if you're batting, and only get hit if you're bowling. Being in the action is the whole point." },
  { big: "Learning beats looking good.", small: "Trying a shot and getting it wrong is better than never trying it. That's how players get better quickly." },
  { big: "Your team needs you in the next moment.", small: "Your mates need your energy now, not you stuck on the last ball. Get back in the game for them." },
];

/**
 * The first screen of each reset: a different outlook each time, picked at
 * random, so "I got out" doesn't open with the same line every visit.
 */
export const RESET_OPENERS: Record<ToughMoment, Outlook[]> = {
  out: [
    { big: "That innings is done.", small: "You can't change it now. What you can choose is what you take from it and how you walk off." },
    { big: "Give the bowler credit.", small: "Sometimes a good ball beats you. That's cricket working the way it should. Next time, you'll have seen that one before." },
    { big: "What did it teach you?", small: "Was it your feet, your shot choice, or just a good ball? Pick one thing, then park it for training." },
    { big: "Your effort still counts.", small: "If you watched the ball and backed your shot, you did your job. The result doesn't change that." },
    { big: "Runs are only one part of it.", small: "You can still have a big say in this game in the field. A catch, a run-out, a tight over. Get ready to make it happen." },
    { big: "Head up on the walk back.", small: "Walk off like someone who'll be back out there next week, because you will be." },
  ],
  hit: [
    { big: "Give the batter credit.", small: "That was a good shot. Nod to yourself, then think about where the next one is going." },
    { big: "What did that ball tell you?", small: "Too full? Too short? Drifting onto the pads? Fix one small thing for the next ball." },
    { big: "There's more than one ball in an over.", small: "One went for runs. You've still got the rest to bowl. A good over can have a boundary in it." },
    { big: "Stay brave.", small: "Bowling it slower and safer gets hit too. Run in hard and bowl the ball you want to bowl." },
    { big: "Don't let them see it.", small: "The batter is watching to see if that got to you. Turn, walk back with your head up, and show them it didn't." },
    { big: "Think like a bowler.", small: "If they like hitting it there, that's a clue. Have a chat with your captain about the field or try a different line." },
  ],
  misfield: [
    { big: "Short memory.", small: "The best fielders let the last one go fast. Notice it, drop it, and be ready." },
    { big: "Make it up with energy.", small: "Back up the next throw, chase hard, gee up the bowler. Effort in the field gets noticed way more than one fumble." },
    { big: "Name it, then leave it.", small: "Eyes off the ball? Stiff hands? Bad bounce? Name it in a word, then save it for training." },
    { big: "Want the next one.", small: "The worst thing is hoping it doesn't come to you. Get low, get ready, and want the ball." },
    { big: "Back your bowler.", small: "Say something positive to the bowler. Helping a mate is the quickest way to get your own head back in the game." },
  ],
};

/** The steps after the opener. */
export const RESET_STEPS: Record<ToughMoment, Outlook[]> = {
  out: [
    { big: "One big breath", small: "In through your nose for 4… out through your mouth for 6." },
    { big: "“Next time.”", small: "Say it to yourself. That innings is finished. The next one is brand new." },
    { big: "Cheer your mates", small: "Pads off, then clap your teammates on. Being a great teammate counts just as much." },
    { big: "One good thing", small: "Think of one thing you did well today. A good shot, a good leave, running hard. There's always something." },
  ],
  hit: [
    { big: "One big breath", small: "In through your nose for 4… out through your mouth for 6, on the walk back to your mark." },
    { big: "“Next ball.”", small: "That ball is finished. Pick your spot for the next one." },
    { big: "Run in and back yourself", small: "Brave bowlers take wickets. Bowl your best ball." },
  ],
  misfield: [
    { big: "Clap it off", small: "Clap your hands once and say “next one”." },
    { big: "Get ready again", small: "Walk in with the bowler, low and ready. You want the next one to come to you." },
    { big: "Something to practise", small: "That's a reason to enjoy training. Getting better is the fun part." },
  ],
};

/** A random index for a pool, different from `avoid` when the pool allows it. */
export function pickIndex(len: number, rand = Math.random, avoid?: number) {
  if (len <= 1) return 0;
  let i = Math.floor(rand() * len) % len;
  if (avoid != null && i === avoid) i = (i + 1) % len;
  return i;
}

/** Full reset for a tough moment: the chosen opener, then the fixed steps. */
export function resetSteps(what: ToughMoment, opener: number): Outlook[] {
  const pool = RESET_OPENERS[what];
  return [pool[((opener % pool.length) + pool.length) % pool.length], ...RESET_STEPS[what]];
}

export const RESET_LINE = "Breathe. \"Next time.\" Cheer your mates.";

// ---------------------------------------------------------------------------
// Schedule helpers (pure, Melbourne time)

/** Current Melbourne weekday, minutes after midnight and date key (YYYY-MM-DD). */
export function melbNow(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-AU", {
      timeZone: "Australia/Melbourne",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const dateKey = now.toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" });
  return { day, minutes, dateKey };
}

export const slotMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

export function formatTime(t: string) {
  const mins = slotMinutes(t);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`;
}

/**
 * The session whose note should show now: from NOTE_LEAD_MIN before it starts
 * until NOTE_TAIL_MIN after, on the same Melbourne day.
 */
export function sessionNow(schedule: ScheduleSlot[], now = new Date()) {
  const n = melbNow(now);
  for (const s of schedule) {
    if (s.day !== n.day) continue;
    const delta = slotMinutes(s.time) - n.minutes;
    if (delta <= NOTE_LEAD_MIN && delta >= -NOTE_TAIL_MIN) return { slot: s, minutesUntil: delta, dateKey: n.dateKey };
  }
  return null;
}

/** Today's game from the weekly routine (Melbourne day), or null. Used to skip drills on game days. */
export function gameToday(schedule: ScheduleSlot[], now = new Date()) {
  const { day } = melbNow(now);
  return schedule.find((s) => s.kind === "match" && s.day === day) ?? null;
}

/** Next session from now (today later on, or the coming days), with days ahead. */
export function nextSession(schedule: ScheduleSlot[], now = new Date()) {
  if (!schedule.length) return null;
  const n = melbNow(now);
  let best: { slot: ScheduleSlot; daysAhead: number; score: number } | null = null;
  for (const s of schedule) {
    let ahead = (s.day - n.day + 7) % 7;
    if (ahead === 0 && slotMinutes(s.time) < n.minutes - NOTE_TAIL_MIN) ahead = 7;
    const score = ahead * 1440 + slotMinutes(s.time);
    if (!best || score < best.score) best = { slot: s, daysAhead: ahead, score };
  }
  return best && { slot: best.slot, daysAhead: best.daysAhead };
}

export function whenLabel(daysAhead: number, slot: ScheduleSlot) {
  const day = daysAhead === 0 ? "Today" : daysAhead === 1 ? "Tomorrow" : DAY_NAMES[slot.day];
  return `${day}, ${formatTime(slot.time)}`;
}

export function cleanSchedule(raw: unknown): ScheduleSlot[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((s) => s && Number.isInteger(s.day) && s.day >= 0 && s.day <= 6 && /^\d{1,2}:\d{2}$/.test(s.time))
    .map((s, i): ScheduleSlot => ({
      id: String(s.id || `s${i}`),
      day: s.day,
      time: s.time,
      kind: s.kind === "match" ? "match" : "training",
      title: String(s.title || (s.kind === "match" ? "Game day" : "Training")).slice(0, 60),
      ...(Number(s.durationMin) >= 15 && Number(s.durationMin) <= 600 ? { durationMin: Math.round(Number(s.durationMin)) } : {}),
    }))
    .slice(0, 14);
}

/** Session whose phone notification is due now (PUSH_FROM_MIN..PUSH_TO_MIN before start). */
export const slotDuration = (s: ScheduleSlot) => s.durationMin ?? (s.kind === "match" ? 150 : 90);

/** After-session reminder window: from 15 min to 2 hours after the session ends. */
export const AFTER_FROM_MIN = 15;
export const AFTER_TO_MIN = 120;

/** Session that finished recently enough for the "add your update" reminder. */
export function sessionDueForAfterPush(schedule: ScheduleSlot[], now = new Date()) {
  const n = melbNow(now);
  for (const s of schedule) {
    if (s.day !== n.day) continue;
    const since = n.minutes - (slotMinutes(s.time) + slotDuration(s));
    if (since >= AFTER_FROM_MIN && since <= AFTER_TO_MIN) return { slot: s, minutesSinceEnd: since, dateKey: n.dateKey };
  }
  return null;
}

/** Session that ended earlier today (up to 8 hours ago), for the home-screen prompt. */
export function sessionEndedToday(schedule: ScheduleSlot[], now = new Date()) {
  const n = melbNow(now);
  let best: { slot: ScheduleSlot; dateKey: string; since: number } | null = null;
  for (const s of schedule) {
    if (s.day !== n.day) continue;
    const since = n.minutes - (slotMinutes(s.time) + slotDuration(s));
    if (since >= 0 && since <= 480 && (!best || since < best.since)) best = { slot: s, dateKey: n.dateKey, since };
  }
  return best;
}

export const CHECKIN_FEELINGS = [
  { v: 4, icon: "🤩", label: "Loved it" },
  { v: 3, icon: "🙂", label: "Good" },
  { v: 2, icon: "😐", label: "Okay" },
  { v: 1, icon: "💪", label: "Tough one" },
];
export const CHECKIN_AREAS = ["Batting", "Bowling", "Fielding", "Keeping", "Running & fitness", "Match practice"];
export const CHECKIN_PROUD = ["A good shot", "A good ball", "A good catch or stop", "Tried something new", "Kept going", "Helped a teammate", "Listened to the coach"];

export function sessionDueForPush(schedule: ScheduleSlot[], now = new Date()) {
  const n = melbNow(now);
  for (const s of schedule) {
    if (s.day !== n.day) continue;
    const delta = slotMinutes(s.time) - n.minutes;
    if (delta >= PUSH_FROM_MIN && delta <= PUSH_TO_MIN) return { slot: s, minutesUntil: delta, dateKey: n.dateKey };
  }
  return null;
}

/** Words that suggest more than cricket nerves. Such thoughts are never sent to the AI. */
const DISTRESS = [/kill/i, /suicid/i, /hurt (my|me|him|her)self/i, /self[- ]?harm/i, /want to die/i, /wanna die/i, /hate (my ?self|me)/i, /no one likes me/i, /nobody likes me/i, /bullied|bully|bullies/i, /cut(ting)? myself/i, /end it/i];
export const isDistress = (t: string) => DISTRESS.some((r) => r.test(t));

export const THOUGHT_PROMPTS = [
  "What's on your mind about cricket?",
  "How are you feeling about your next game?",
  "Anything worrying you a bit?",
  "What went well this week?",
];

/**
 * One-off games and training sessions from the calendar (e.g. filling in for
 * another team), turned into slots for today so they get the same pre-session
 * note, phone notifications and after-session review as the weekly routine.
 * Skips a calendar entry that is just a weekly session again (same kind, same
 * day, within an hour of the routine time).
 */
export function withTodaysGames(
  schedule: ScheduleSlot[],
  events: { id: string; type: string; title: string; startsAt: Date }[],
  now = new Date(),
): ScheduleSlot[] {
  const n = melbNow(now);
  const extra: ScheduleSlot[] = [];
  for (const e of events) {
    if (e.type !== "match" && e.type !== "training") continue;
    const kind: SessionKind = e.type;
    const m = melbNow(e.startsAt);
    if (m.dateKey !== n.dateKey) continue;
    const dup = schedule.some((s) => s.kind === kind && s.day === m.day && Math.abs(slotMinutes(s.time) - m.minutes) <= 60);
    if (dup) continue;
    const time = `${String(Math.floor(m.minutes / 60)).padStart(2, "0")}:${String(m.minutes % 60).padStart(2, "0")}`;
    extra.push({ id: `ev-${e.id}`, day: m.day, time, kind, title: e.title.slice(0, 60) || (kind === "match" ? "Game" : "Training") });
  }
  return [...schedule, ...extra];
}
