import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { roleOf, type UserRole } from "@/data/roles";

export interface AnalysisResult {
  /** Set only by the built-in reader. */
  topics?: string[];
  alsoImpact?: string;
  summary: string;
  personalizedImpact: string;
  shortTermEffects: string;
  longTermEffects: string;
  risks: string[];
  opportunities: string[];
  actionableSteps: string[];
}

const asText = (r: AnalysisResult, role: UserRole) =>
  [
    `For ${roleOf(role).as}: ${r.personalizedImpact}`,
    `The news: ${r.summary}`,
    `Next 6 months: ${r.shortTermEffects}`,
    `1 to 5 years: ${r.longTermEffects}`,
    `Watch out for:\n${r.risks.map((x) => `- ${x}`).join("\n")}`,
    `Could help you:\n${r.opportunities.map((x) => `- ${x}`).join("\n")}`,
    `Next steps:\n${r.actionableSteps.map((x) => `- ${x}`).join("\n")}`,
  ].join("\n\n");

export function Reading({ result, role }: { result: AnalysisResult; role: UserRole }) {
  const [copied, setCopied] = useState<"yes" | "no" | null>(null);
  const [done, setDone] = useState<number[]>([]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asText(result, role));
      setCopied("yes");
    } catch {
      setCopied("no");
    }
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <div className="lift">
    <article className="cutting paper p-beige" style={{ backgroundSize: "cover, 100% 100%" }}>
      <div className="paper p-filter relative overflow-hidden px-6 py-12 text-white md:px-14 md:py-20">
        <div aria-hidden="true" className="absolute -right-24 -top-40 h-[30rem] w-[30rem] rounded-full border-[3px] border-white/25" />
        <div aria-hidden="true" className="absolute -right-10 -top-24 h-[24rem] w-[24rem] rounded-full bg-white/10" />
        <h3 className="relative text-lg font-semibold">What it means for you as {roleOf(role).as}</h3>
        <p className="relative mt-4 max-w-[34ch] text-2xl font-bold leading-snug md:text-4xl md:leading-[1.2]">{result.personalizedImpact}</p>
        {result.alsoImpact && <p className="relative mt-6 max-w-[52ch] text-lg leading-relaxed md:text-xl">Also in this story, {result.topics?.[1]}: {result.alsoImpact}</p>}
      </div>

      <div className="space-y-14 px-6 py-12 md:space-y-20 md:px-14 md:py-16">
        <section className="grid gap-3 md:grid-cols-[14rem_1fr] md:gap-10">
          <h3 className="text-xl font-bold">The news, plainly</h3>
          <p className="max-w-[60ch] font-news text-xl leading-relaxed md:text-2xl md:leading-normal">{result.summary}</p>
        </section>

        <section>
          <h3 className="text-xl font-bold">When you'll feel it</h3>
          {/* Drawn to scale-ish: six months is a short stretch of a five-year line. */}
          <div className="mt-6 grid gap-8 md:grid-cols-[1fr_2fr] md:gap-0">
            {[
              { t: "Next 6 months", d: result.shortTermEffects, line: "bg-filter" },
              { t: "1 to 5 years", d: result.longTermEffects, line: "bg-filter/35" },
            ].map((x) => (
              <div key={x.t} className="md:pr-10">
                <div aria-hidden="true" className={`tint mb-5 h-2 md:-mr-10 ${x.line}`} />
                <h4 className="font-bold">{x.t}</h4>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-soft">{x.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 md:grid-cols-2 md:gap-14">
          {[
            { t: "Could help you", list: result.opportunities },
            { t: "Watch out for", list: result.risks },
          ].map((x) => (
            <div key={x.t}>
              <h3 className="text-xl font-bold">{x.t}</h3>
              <ul className="mt-4 divide-y divide-rule border-y border-rule">
                {x.list?.map((item) => (
                  <li key={item} className="py-3.5 leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h3 className="text-xl font-bold">What to do next</h3>
          <ul className="mt-5 space-y-2">
            {result.actionableSteps?.map((step, i) => (
              <li key={step}>
                <label className="flex cursor-pointer gap-4 rounded-[3px] bg-sheet/70 p-4 shadow-[0_1px_2px_hsl(var(--ink)/0.25)] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-filter md:p-5">
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={done.includes(i)}
                    onChange={() => setDone((d) => (d.includes(i) ? d.filter((n) => n !== i) : [...d, i]))}
                  />
                  <span className="tint mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full border-2 border-filter text-transparent peer-checked:bg-filter peer-checked:text-white">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="leading-relaxed peer-checked:text-soft peer-checked:line-through">{step}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-rule pt-8">
          <p className="max-w-[60ch] text-soft">
            {result.topics
              ? `Put together in your browser from notes on ${result.topics.join(" and ")}, not by AI. The summary is quoted from your text. Check the original before you act on it.`
              : "Written by AI from the text you pasted. It can be wrong, so check the original before you act on it."}
          </p>
          <button type="button" onClick={copy} className="flex min-h-11 items-center gap-2 rounded-full border-2 border-ink px-5 font-bold transition-colors hover:bg-ink hover:text-sheet">
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span aria-live="polite">{copied === "yes" ? "Copied" : copied === "no" ? "Couldn't copy" : "Copy this reading"}</span>
          </button>
        </div>
      </div>
    </article>
    </div>
  );
}
