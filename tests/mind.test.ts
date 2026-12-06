import { describe, expect, it } from "vitest";
import { gameToday, DEFAULT_SCHEDULE, LESSONS, NOTE_FALLBACKS, OUTLOOKS, RESET_OPENERS, RESET_STEPS, pickIndex, resetSteps, cleanSchedule, formatTime, isDistress, nextSession, sessionDueForAfterPush, sessionEndedToday, sessionDueForPush, sessionNow, withTodaysGames } from "@/content/mind";

// November = AEDT (UTC+11).
describe("mind schedule", () => {
  it("shows the Monday note within 2.5 hours of training", () => {
    const s = sessionNow(DEFAULT_SCHEDULE, new Date("2026-11-30T03:30:00Z")); // Mon 2:30pm
    expect(s?.slot.id).toBe("mon");
    expect(s?.minutesUntil).toBe(90);
    expect(sessionNow(DEFAULT_SCHEDULE, new Date("2026-11-30T01:20:00Z"))).toBeNull(); // 12:20pm, too early
  });
  it("keeps the note a little after the start", () => {
    expect(sessionNow(DEFAULT_SCHEDULE, new Date("2026-12-02T06:20:00Z"))?.slot.kind).toBe("match"); // Wed 5:20pm
    expect(sessionNow(DEFAULT_SCHEDULE, new Date("2026-12-02T07:00:00Z"))).toBeNull(); // Wed 6pm
  });
  it("finds the next session", () => {
    expect(nextSession(DEFAULT_SCHEDULE, new Date("2026-12-01T00:00:00Z"))).toMatchObject({ slot: { id: "wed" }, daysAhead: 1 });
    expect(nextSession(DEFAULT_SCHEDULE, new Date("2026-12-03T09:00:00Z"))).toMatchObject({ slot: { id: "mon" }, daysAhead: 4 }); // Thu 8pm
  });
  it("formats and cleans", () => {
    expect(formatTime("17:15")).toBe("5:15pm");
    expect(formatTime("16:00")).toBe("4pm");
    expect(cleanSchedule([{ day: 9, time: "16:00" }, { day: 2, time: "bad" }, { day: 0, time: "09:30", kind: "match" }])).toEqual([
      { id: "s0", day: 0, time: "09:30", kind: "match", title: "Game day" },
    ]);
  });
  it("backup notes avoid negative words", () => {
    for (const t of [...NOTE_FALLBACKS.match, ...NOTE_FALLBACKS.training]) expect(t).not.toMatch(/fail|disappoint|let (\w+ )?down/i);
  });
  it("sends the phone notification 30 to 150 minutes before", () => {
    expect(sessionDueForPush(DEFAULT_SCHEDULE, new Date("2026-12-03T04:15:00Z"))?.slot.id).toBe("thu"); // Thu 3:15pm, 2h before 5:15
    expect(sessionDueForPush(DEFAULT_SCHEDULE, new Date("2026-12-03T05:55:00Z"))).toBeNull(); // 4:55pm, 20 min before
    expect(sessionDueForPush(DEFAULT_SCHEDULE, new Date("2026-12-03T03:00:00Z"))).toBeNull(); // 2pm, too early
  });
  it("covers bowling and fielding, not just batting", () => {
    expect(LESSONS.map((l) => l.id)).toEqual(expect.arrayContaining(["ok-to-get-out", "hit-for-four", "misfields"]));
    expect(Object.keys(RESET_STEPS)).toEqual(["out", "hit", "misfield"]);
  });
  it("offers varied outlooks instead of repeating 'it happens to everyone'", () => {
    const lines = [...OUTLOOKS, ...Object.values(RESET_OPENERS).flat(), ...NOTE_FALLBACKS.match, ...NOTE_FALLBACKS.training].map((o) =>
      typeof o === "string" ? o : `${o.big} ${o.small}`,
    );
    for (const l of lines) expect(l).not.toMatch(/happens to (every|all|the best)|even the best|batting order|fail|disappoint/i);
    expect(OUTLOOKS.length).toBeGreaterThanOrEqual(10);
    expect(new Set(OUTLOOKS.map((o) => o.big)).size).toBe(OUTLOOKS.length);
    for (const k of ["out", "hit", "misfield"] as const) expect(RESET_OPENERS[k].length).toBeGreaterThanOrEqual(4);
  });
  it("knows when today is a game day (Melbourne time)", () => {
    expect(gameToday(DEFAULT_SCHEDULE, new Date("2026-12-02T04:00:00Z"))?.id).toBe("wed"); // Wed 3pm Melbourne
    expect(gameToday(DEFAULT_SCHEDULE, new Date("2026-12-01T04:00:00Z"))).toBeNull(); // Tue
    expect(gameToday(DEFAULT_SCHEDULE, new Date("2026-12-02T14:00:00Z"))).toBeNull(); // Thu 1am Melbourne
  });
  it("starts each reset with the chosen opener, then the usual steps", () => {
    const s = resetSteps("out", 2);
    expect(s[0]).toBe(RESET_OPENERS.out[2]);
    expect(s.slice(1)).toEqual(RESET_STEPS.out);
    expect(resetSteps("hit", 99)[0]).toBe(RESET_OPENERS.hit[99 % RESET_OPENERS.hit.length]);
    expect(pickIndex(5, () => 0.99)).toBe(4);
    expect(pickIndex(5, () => 0, 0)).toBe(1);
    expect(pickIndex(1)).toBe(0);
  });
  it("spots thoughts that need a grown-up, not normal cricket nerves", () => {
    expect(isDistress("I feel like nobody likes me at cricket")).toBe(true);
    expect(isDistress("I'm nervous about getting out on Wednesday")).toBe(false);
    expect(isDistress("I got hit for six and felt bad")).toBe(false);
  });
  it("reminds him to add an update after the session ends", () => {
    expect(sessionDueForAfterPush(DEFAULT_SCHEDULE, new Date("2026-11-30T06:50:00Z"))?.slot.id).toBe("mon"); // Mon 5:50pm, 20 min after 5:30 end
    expect(sessionDueForAfterPush(DEFAULT_SCHEDULE, new Date("2026-11-30T06:35:00Z"))).toBeNull(); // 5:35pm, too soon
    expect(sessionDueForAfterPush(DEFAULT_SCHEDULE, new Date("2026-12-02T08:50:00Z"))?.slot.kind).toBe("match"); // Wed 7:50pm
    expect(sessionDueForAfterPush([{ ...DEFAULT_SCHEDULE[0], durationMin: 60 }], new Date("2026-11-30T06:20:00Z"))?.slot.id).toBe("mon"); // 1h session
    expect(sessionEndedToday(DEFAULT_SCHEDULE, new Date("2026-11-30T09:00:00Z"))?.slot.id).toBe("mon"); // 8pm
    expect(sessionEndedToday(DEFAULT_SCHEDULE, new Date("2026-11-30T05:00:00Z"))).toBeNull(); // 4pm, still on
  });
});

describe("one-off games", () => {
  // Fri 4 Dec 2026, 6pm Melbourne (AEDT) = 07:00Z
  const ev = { id: "x1", type: "match", title: "U15s vs Kew", startsAt: new Date("2026-12-04T07:00:00Z") };
  it("adds today's calendar game to the schedule", () => {
    const s = withTodaysGames(DEFAULT_SCHEDULE, [ev], new Date("2026-12-04T03:00:00Z"));
    expect(s.find((x) => x.id === "ev-x1")).toMatchObject({ day: 5, time: "18:00", kind: "match", title: "U15s vs Kew" });
    expect(sessionNow(s, new Date("2026-12-04T05:30:00Z"))?.slot.id).toBe("ev-x1");
    expect(sessionDueForAfterPush(s, new Date("2026-12-04T09:45:00Z"))?.slot.id).toBe("ev-x1");
  });
  it("ignores other days, non-games and the weekly game repeated on the calendar", () => {
    expect(withTodaysGames(DEFAULT_SCHEDULE, [ev], new Date("2026-12-03T03:00:00Z"))).toHaveLength(3);
    expect(withTodaysGames(DEFAULT_SCHEDULE, [{ ...ev, type: "rest" }], new Date("2026-12-04T03:00:00Z"))).toHaveLength(3);
    expect(withTodaysGames(DEFAULT_SCHEDULE, [{ ...ev, type: "training" }], new Date("2026-12-04T03:00:00Z"))[3]).toMatchObject({ kind: "training" });
    const wed = { ...ev, startsAt: new Date("2026-12-02T06:00:00Z") }; // Wed 5pm
    expect(withTodaysGames(DEFAULT_SCHEDULE, [wed], new Date("2026-12-02T03:00:00Z"))).toHaveLength(3);
  });
});

import { GREATS, quoteFor, quoteOfDay } from "@/content/greats";

describe("Test greats quotes", () => {
  it("gives a different quote on consecutive days and cycles through all of them", () => {
    const seen = new Set<string>();
    for (let i = 0; i < GREATS.length; i++) seen.add(quoteOfDay(new Date(Date.UTC(2026, 11, 6, 2) + i * 86_400_000)).id);
    expect(seen.size).toBe(GREATS.length);
  });
  it("matches quotes to tough moments", () => {
    for (const m of ["out", "hit", "misfield"] as const) expect(quoteFor(m, () => 0.99).moments).toContain(m);
  });
  it("has unique ids, a source for each, and never mentions batting order", () => {
    expect(new Set(GREATS.map((q) => q.id)).size).toBe(GREATS.length);
    for (const q of GREATS) {
      expect(q.source.length).toBeGreaterThan(5);
      expect(`${q.text} ${q.about}`.toLowerCase()).not.toMatch(/batting order|opener|number \d/);
    }
  });
});
