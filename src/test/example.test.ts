import { describe, expect, it } from "vitest";
import { roles, samples } from "@/data/roles";
import { quickReading, topics } from "@/lib/quickReading";

describe("the built-in reader", () => {
  it("recognises every sample's topic, for every reader", () => {
    const want = ["income tax", "GST", "work and labour law"];
    samples.forEach((s, i) => roles.forEach((r) => expect(quickReading(s.text, r.id)?.topics?.[0]).toBe(want[i])));
  });
  it("only quotes the pasted text in the summary", () => {
    const text = samples[0].text;
    const { summary } = quickReading(text, "student")!;
    summary.split(/(?<=\.)\s/).forEach((s) => expect(text).toContain(s));
  });
  it("says nothing when it knows nothing", () => {
    expect(quickReading("The home team won by six wickets with four balls left to play.", "student")).toBeNull();
  });
  it("has a note for all five readers on every topic", () => {
    topics.forEach((t) => roles.forEach((r) => expect(t.means[r.id].length).toBeGreaterThan(40)));
  });
});
