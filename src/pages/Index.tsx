import { useEffect, useRef, useState } from "react";
import { Filters } from "@/components/Filters";
import { Lens } from "@/components/Lens";
import { Reading, type AnalysisResult } from "@/components/Reading";
import { roleOf, samples, type UserRole } from "@/data/roles";

const isLink = (s: string) => /^https?:\/\/\S+$/i.test(s.trim());

const Mark = () => (
  <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
    <circle cx="14" cy="14" r="11" style={{ fill: "hsl(var(--glow))" }} className="tint stroke-[#6a6570]" strokeWidth="3" />
    <path d="M22 22l8 8" className="stroke-[#6a6570]" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const Index = () => {
  const [role, setRole] = useState<UserRole>("salaried");
  const [text, setText] = useState("");
  const [reading, setReading] = useState<{ role: UserRole; text: string; result: AnalysisResult } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  const out = useRef<HTMLDivElement>(null);
  const cache = useRef(new Map<string, AnalysisResult>());

  useEffect(() => {
    if (reading) out.current?.scrollIntoView({ block: "start" });
  }, [reading]);

  const read = async () => {
    const news = text.trim();
    const fail = (m: string) => {
      setError(m);
      field.current?.focus();
    };
    if (!news) return fail("Paste some news first.");
    if (isLink(news)) return fail("I can't open links. Copy the article's text and paste that instead.");
    if (news.length < 40) return fail("That's too short to read. Paste at least a full sentence or two.");
    setError("");

    const key = `${role}\n${news}`;
    const known = cache.current.get(key);
    if (known) return setReading({ role, text: news, result: known });

    setLoading(true);
    let result: AnalysisResult | null = null;
    // The AI reader is optional: it runs only where a Supabase project is set up for it.
    if (import.meta.env.VITE_AI_READER === "on") {
      try {
        const { supabase } = await import("@/integrations/supabase/client");
        const { data, error: failed } = await supabase.functions.invoke("analyze-news", { body: { newsText: news, userRole: role } });
        if (failed) throw failed;
        if (data?.personalizedImpact) result = data;
      } catch (e) {
        console.warn("analyze-news failed, using the built-in reader:", e);
      }
    }
    if (!result) {
      const [{ quickReading, topics }] = await Promise.all([import("@/lib/quickReading"), new Promise((r) => setTimeout(r, 1100))]);
      result = quickReading(news, role);
      if (!result) {
        setLoading(false);
        return fail(`I couldn't find a topic I know in that. I can read news about ${topics.map((t) => t.name).slice(0, -1).join(", ")}, and ${topics[topics.length - 1].name}.`);
      }
    }
    cache.current.set(key, result);
    setReading({ role, text: news, result });
    setLoading(false);
  };

  return (
    <div data-role={role} className="on-table paper p-table min-h-screen overflow-x-clip" style={{ backgroundSize: "cover, 100% 100%" }}>
      <header className="mx-auto flex max-w-[84rem] items-center justify-between px-5 py-5 md:px-10">
        <a href="/" className="flex items-center gap-2 text-lg font-extrabold sm:gap-2.5 sm:text-xl tracking-tight text-ink min-h-11">
          <Mark /> <span className="max-[359px]:text-base">ImpactLens</span>
        </a>
        <a href="#read" className="flex min-h-11 items-center whitespace-nowrap rounded-full bg-[#f0bfcf] px-4 font-bold text-[#1d1420] transition-colors hover:bg-white max-[359px]:px-3 max-[359px]:text-sm sm:px-5">Read my news</a>
      </header>

      <main>
        <section className="mx-auto max-w-[88rem] px-3 pb-20 pt-3 md:px-8 md:pb-32">
          <div className="newspaper lift">
          <div data-role={role} className="sheet-in on-paper paper p-beige relative overflow-hidden rounded-[3px] px-4 pb-6 pt-8 text-ink md:px-12 md:pb-10 md:pt-12" style={{ backgroundSize: "cover, 100% 100%" }}>
          <span aria-hidden="true" className="crease !absolute !z-[1]" />
          <div className="grid items-end gap-8 xl:grid-cols-[1fr_auto] xl:gap-16">
            <h1 className="max-w-[13ch] text-5xl max-[359px]:text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.035em] md:text-7xl lg:text-[5.5rem]">See your side of the news</h1>
            <Filters role={role} onChange={setRole} legend="I'm reading as" />
          </div>
          <div className="mt-10 border-t-2 border-ink md:mt-16">
            <Lens role={role} />
          </div>
          <p className="border-t border-rule pt-4 text-soft">Four lines from the Union Budget, February 2025. This example is written by hand; yours is read for you below.</p>
          </div>
          <div aria-hidden="true" className="half"><i className="paper p-beige" /><b className="paper p-beige">{Array.from({ length: 44 }, (_, n) => <i key={n} style={{ width: `${62 + ((n * 37) % 38)}%` }} />)}</b></div>
          </div>
        </section>

        <section id="read" className="scroll-mt-6 px-3 md:px-6">
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (!loading) read();
            }}
            className="mx-auto max-w-[88rem] px-2 py-8 md:px-8 md:py-16"
          >
            <h2 className="text-4xl font-extrabold leading-none tracking-[-0.03em] md:text-6xl">Now put your own under it</h2>
            <label htmlFor="news" className="mt-4 block text-lg text-soft">Paste an article, or the paragraph that worries you. Tax, GST, jobs, loans, prices, exams, business, markets and insurance all work.</label>

            <div className="on-paper lift relative mt-8">
              <span aria-hidden="true" className="tape paper p-pink -left-5 -top-3 -rotate-[28deg]" />
              <span aria-hidden="true" className="tape paper p-purple -right-5 -top-3 rotate-[26deg]" />
              <div className="relative overflow-hidden rounded-[3px]">
              <textarea
                id="news"
                ref={field}
                value={text}
                readOnly={loading}
                onChange={(e) => {
                  setText(e.target.value);
                  if (error) setError("");
                }}
                aria-invalid={!!error}
                aria-describedby={error ? "news-error" : undefined}
                rows={7}
                className={`tint paper p-beige block w-full resize-y rounded-[3px] border-2 p-5 pt-9 text-ink font-news text-xl leading-relaxed outline-none focus:border-filter md:p-10 md:text-2xl md:leading-relaxed ${error ? "border-filter" : "border-transparent"}`}
              />
              {loading && <span aria-hidden="true" className="glass scan absolute h-32 w-32 rounded-full opacity-85" />}
              </div>
            </div>
            <div aria-live="polite">{error && <p id="news-error" className="mt-3 max-w-[70ch] font-semibold text-[#f4b9cb]">{error}</p>}</div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="text-soft">Or try</span>
              {samples.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setText(s.text);
                    setError("");
                  }}
                  className="min-h-11 font-semibold underline decoration-[#f0bfcf] decoration-2 underline-offset-4 hover:text-[#f0bfcf]"
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-t border-rule pt-8">
              <Filters role={role} onChange={setRole} legend="Read it as" />
              <button
                type="submit"
                aria-disabled={loading}
                className="min-h-14 w-full rounded-full bg-[#f0bfcf] px-8 text-lg font-bold text-[#1d1420] transition-colors hover:bg-white sm:w-auto"
              >
                {loading ? "Reading it now" : `Read it as ${roleOf(role).as}`}
              </button>
            </div>
          </form>
        </section>

        <div ref={out} className="scroll-mt-6 px-3 pt-10 md:px-6" aria-live="polite">
          {reading && (
            <div data-role={reading.role} className="on-paper mx-auto max-w-[80rem]">
              <Reading key={`${reading.role}${reading.text}`} result={reading.result} role={reading.role} />
            </div>
          )}
        </div>
      </main>

      <footer className="mx-auto flex max-w-[84rem] flex-wrap justify-between gap-3 px-5 items-center py-14 text-soft md:px-10">
        <p>ImpactLens, by Akash Lakhwan and Ayush Bansal</p>
        <a className="flex min-h-11 items-center font-semibold text-ink underline underline-offset-4" href="https://github.com/SUPREME-AKASH-DEVELOPER/impact-lens-ai">Source on GitHub</a>
      </footer>
    </div>
  );
};

export default Index;
