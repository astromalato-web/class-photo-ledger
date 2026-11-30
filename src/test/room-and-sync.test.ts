import { describe, expect, it } from "vitest";
import { roomCodeAccepted, generateRoomCodes, syncPlan, nextHeartbeatDelay, isOnline, agoLabel, clientInfo, webBypassActive } from "../lib/room-rules";

describe("per-section room codes", () => {
  const codes = { "12A": "1111", "12B": "2222", "12C": "3333" };
  it("accepts only the student's own section code", () => {
    expect(roomCodeAccepted(codes, "12A", "1111")).toBe(true);
    expect(roomCodeAccepted(codes, "12A", "2222")).toBe(false);
    expect(roomCodeAccepted(codes, "12A", "3333")).toBe(false);
    expect(roomCodeAccepted(codes, "12A", undefined)).toBe(false);
  });
  it("generates three distinct 4-digit codes", () => {
    let i = 0; const seq = [0.1, 0.1, 0.2, 0.3];
    const out = generateRoomCodes(["12A", "12B", "12C"], () => seq[i++] ?? 0.5);
    expect(Object.values(out).every((c) => /^\d{4}$/.test(c))).toBe(true);
    expect(new Set(Object.values(out)).size).toBe(3);
  });
});

describe("emergency web access", () => {
  it("is active only until its end time", () => {
    const t = Date.parse("2026-11-30T08:00:00Z");
    expect(webBypassActive("2026-11-30T09:00:00Z", t)).toBe(true);
    expect(webBypassActive("2026-11-30T07:00:00Z", t)).toBe(false);
    expect(webBypassActive(null, t)).toBe(false);
  });
});

describe("cohort speed optimizer", () => {
  it("keeps 15s heartbeats for 20 or 40 students", () => {
    expect(syncPlan(20).heartbeatMs).toBe(15_000);
    expect(syncPlan(40).heartbeatMs).toBe(15_000);
  });
  it("smooths to 25s with wider jitter for 60, 80 or All", () => {
    for (const l of [60, 80, null]) expect(syncPlan(l).heartbeatMs).toBe(25_000);
    const plan = syncPlan(80);
    expect(nextHeartbeatDelay(plan, () => 0)).toBe(25_000);
    expect(nextHeartbeatDelay(plan, () => 0.999)).toBeLessThan(25_000 + plan.jitterMs);
  });
});

describe("live sign-in monitor", () => {
  const t = Date.parse("2026-11-30T08:00:00Z");
  it("shows online for recent pings and readable ages", () => {
    expect(isOnline("2026-11-30T07:59:56Z", t)).toBe(true);
    expect(isOnline("2026-11-30T07:55:00Z", t)).toBe(false);
    expect(agoLabel("2026-11-30T07:59:56Z", t)).toBe("4s ago");
    expect(agoLabel("2026-11-30T07:58:00Z", t)).toBe("2m ago");
  });
  it("labels the app and desktop browsers", () => {
    expect(clientInfo("Mozilla/5.0 (Linux; Android 12) BHSSSExamApp/1.3")).toEqual({ kind: "Android App", version: "1.3" });
    expect(clientInfo("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120").kind).toBe("Desktop Web");
  });
});
