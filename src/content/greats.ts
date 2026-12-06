/**
 * Real words from Test cricketers on the mental side of the game. Every quote
 * is copied from a published interview or press conference (source on each
 * entry) and must stay word-for-word: never invent or "tidy up" a quote here.
 *
 * Each one gives a different outlook (turn it into fuel, process over result,
 * learn then let go, focus on your own job, nerves as a weapon, enjoyment,
 * backing yourself), so the Mind tab doesn't keep saying the same thing.
 */

import type { ToughMoment } from "./mind";

export interface GreatQuote {
  id: string;
  text: string;
  who: string;
  /** One line of context Liam sees under the name. */
  about: string;
  /** Tough moments this quote speaks to, for the reset screens. */
  moments: ToughMoment[];
  /** Where the quote was published (for the parent, not shown to Liam). */
  source: string;
}

export const GREATS: GreatQuote[] = [
  {
    id: "broad-sixes",
    text: "I think it steeled me up to make me the competitor I am to this day and has driven me forward a huge amount.",
    who: "Stuart Broad, England",
    about: "On being hit for six sixes in one over at 21. He went on to take 604 Test wickets.",
    moments: ["hit"],
    source: "Sky Sports interview, July 2023 (reported by WION)",
  },
  {
    id: "stokes-setbacks",
    text: "Setbacks make you want to be better again.",
    who: "Ben Stokes, England",
    about: "Days after being hit for four sixes in a row to lose the 2016 T20 World Cup final. Three years later he won England a World Cup final.",
    moments: ["hit", "out"],
    source: "Sky Sports, 8 April 2016",
  },
  {
    id: "dravid-drains",
    text: "Learning from what happened on the day is something - you can spend time reflecting and learning, and you must do that if you're constantly looking to learn and do better. But worrying about it all day or keeping it in your head just drains you.",
    who: "Rahul Dravid, India",
    about: "Over 13,000 Test runs, on what to do after a bad day.",
    moments: ["out", "misfield"],
    source: "ESPNcricinfo Inside Out podcast with WV Raman, 23 July 2020",
  },
  {
    id: "dravid-fifty",
    text: "A guy who has an average of 50 in international cricket has failed a lot more times than he has succeeded.",
    who: "Rahul Dravid, India",
    about: "On why one score never tells the whole story.",
    moments: ["out"],
    source: "ESPNcricinfo Inside Out podcast with WV Raman, 23 July 2020",
  },
  {
    id: "cummins-plan",
    text: "You could have a perfect plan, perfect execution, but the batter might still hit a four or six from that ball.",
    who: "Pat Cummins, Australia",
    about: "Australia's Test captain, on bowling well and still going for runs.",
    moments: ["hit"],
    source: "The Cricket Monthly interview, 4 June 2024",
  },
  {
    id: "cummins-worry",
    text: "You can worry about them or you can start thinking about what you as a bowler can do.",
    who: "Pat Cummins, Australia",
    about: "On facing a batter who is on top.",
    moments: ["hit"],
    source: "The Cricket Monthly interview, 4 June 2024",
  },
  {
    id: "rhodes-adrenaline",
    text: "I believe adrenaline is harnessed fear. You can either be inhibited by your fear, or sharper because of it.",
    who: "Jonty Rhodes, South Africa",
    about: "One of the greatest fielders of all time, on nerves.",
    moments: ["misfield"],
    source: "The Cricket Monthly, \"Fielding isn't work when you're enjoying it\"",
  },
  {
    id: "rhodes-enjoy",
    text: "First and foremost you have to enjoy being out there.",
    who: "Jonty Rhodes, South Africa",
    about: "His first rule of fielding.",
    moments: ["misfield"],
    source: "The Cricket Monthly, \"Fielding isn't work when you're enjoying it\"",
  },
  {
    id: "smith-next-ball",
    text: "The most important thing from my point of view is to just let it go, ignore it and focus on that next ball.",
    who: "Steve Smith, Australia",
    about: "On what to do when the other team is getting in your head.",
    moments: ["out", "hit", "misfield"],
    source: "Steve Smith Cricket Academy YouTube (reported by Sportskeeda)",
  },
  {
    id: "smith-perform",
    text: "The way I deal with negative commentary or media or noise is to go out there and perform and do the best that I can.",
    who: "Steve Smith, Australia",
    about: "On shutting out the noise.",
    moments: [],
    source: "Steve Smith Cricket Academy YouTube (reported by Sportskeeda)",
  },
  {
    id: "dhoni-process",
    text: "We have to think of the process more than the result.",
    who: "MS Dhoni, India",
    about: "Two months before captaining India to the 2011 World Cup.",
    moments: [],
    source: "BCCI, \"Focus is on process: MSD\", 18 February 2011",
  },
  {
    id: "sangakkara-unafraid",
    text: "I think mental strength is about being unafraid to make mistakes, unafraid to take that little risk.",
    who: "Kumar Sangakkara, Sri Lanka",
    about: "Over 12,000 Test runs, on what mental strength really means.",
    moments: ["out", "misfield"],
    source: "ESPNcricinfo interview, 23 February 2013",
  },
  {
    id: "tendulkar-motivation",
    text: "I learned how to channel the pressure into motivation.",
    who: "Sachin Tendulkar, India",
    about: "Test cricket's highest run-scorer, on handling expectations.",
    moments: [],
    source: "Backstage with Boria, March 2025 (reported by ANI)",
  },
  {
    id: "tendulkar-faith",
    text: "There will be failures, there will be setbacks, but never lose faith in yourself.",
    who: "Sachin Tendulkar, India",
    about: "His advice to young players.",
    moments: ["out"],
    source: "Backstage with Boria, March 2025 (reported by ANI)",
  },
  {
    id: "root-nerves",
    text: "I don't want nerves to get in the way of me having a blast.",
    who: "Joe Root, England",
    about: "England's highest Test run-scorer.",
    moments: [],
    source: "Wisden, \"Joe Root: Stillness in a storm\", 29 October 2015",
  },
  {
    id: "perry-control",
    text: "I don't think you can really worry too much about any other team or what they're doing. You're only reacting then.",
    who: "Ellyse Perry, Australia",
    about: "Test all-rounder and multiple World Cup winner, on focusing on your own game.",
    moments: [],
    source: "ESPNcricinfo interview, October 2024",
  },
];

/**
 * The quote for a given Melbourne day. Walks through the whole list in order,
 * one per day, so nothing repeats until every quote has had its turn.
 */
export function quoteOfDay(d = new Date()): GreatQuote {
  const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Melbourne" }).format(d);
  const day = Math.floor(Date.UTC(+ymd.slice(0, 4), +ymd.slice(5, 7) - 1, +ymd.slice(8, 10)) / 86_400_000);
  return GREATS[((day % GREATS.length) + GREATS.length) % GREATS.length];
}

/** A quote that speaks to this tough moment, picked at random. */
export function quoteFor(what: ToughMoment, rand = Math.random): GreatQuote {
  const pool = GREATS.filter((q) => q.moments.includes(what));
  const list = pool.length ? pool : GREATS;
  return list[Math.floor(rand() * list.length) % list.length];
}
