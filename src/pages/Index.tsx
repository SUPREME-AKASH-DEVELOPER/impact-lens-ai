import { useEffect, useRef, useState } from "react";
import { Filters } from "@/components/Filters";
import { Lens } from "@/components/Lens";
import { Reading, type AnalysisResult } from "@/components/Reading";
import { roleOf, samples, type UserRole } from "@/data/roles";

const isLink = (s: string) => /^https?:\/\/\S+$/i.test(s.trim());

const Mark = () => (
  <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
    <circle cx="14" cy="14" r="11" className="tint fill-filter stroke-ink" strokeWidth="3" />
    <path d="M22 22l8 8" className="stroke-ink" strokeWidth="4" strokeLinecap="round" />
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
    try {
      // Only needed once someone asks for a reading.
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error: failed } = await supabase.functions.invoke("analyze-news", { body: { newsText: news, userRole: role } });
      if (failed) throw failed;
      if (!data?.personalizedImpact) throw new Error(data?.error || "Incomplete answer");
      cache.current.set(key, data);
      setReading({ role, text: news, result: data });
    } catch (e) {
      console.warn("analyze-news failed:", e);
      setError("The reading didn't come through. Your text is still here, so wait a moment and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-role={role} className="min-h-screen overflow-x-clip">
      <header className="mx-auto flex max-w-[84rem] items-center justify-between px-5 py-5 md:px-10">
        <a href="/" className="flex items-center gap-2 text-lg font-extrabold sm:gap-2.5 sm:text-xl tracking-tight">
          <Mark /> <span className="max-[359px]:text-base">ImpactLens</span>
        </a>
        <a href="#read" className="flex min-h-11 items-center whitespace-nowrap rounded-full bg-ink px-4 font-bold max-[359px]:px-3 max-[359px]:text-sm sm:px-5 text-sheet hover:bg-filter">Read my news</a>
      </header>

      <main>
        <section className="mx-auto max-w-[84rem] px-5 pb-20 pt-8 md:px-10 md:pb-32 md:pt-14">
          <div className="grid items-end gap-8 xl:grid-cols-[1fr_auto] xl:gap-16">
            <h1 className="max-w-[13ch] text-5xl max-[359px]:text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.035em] md:text-7xl lg:text-[5.5rem]">See your side of the news</h1>
            <Filters role={role} onChange={setRole} legend="I'm reading as" />
          </div>
          <div className="mt-10 border-t-2 border-ink md:mt-16">
            <Lens role={role} />
          </div>
          <p className="border-t border-rule pt-4 text-soft">Four lines from the Union Budget, February 2025. This example is written by hand; yours is read by AI.</p>
        </section>

        <section id="read" className="scroll-mt-6 px-3 md:px-6">
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (!loading) read();
            }}
            className="mx-auto max-w-[84rem] rounded-[2rem] bg-sheet px-5 py-12 md:rounded-[3rem] md:px-14 md:py-20"
          >
            <h2 className="text-4xl font-extrabold leading-none tracking-[-0.03em] md:text-6xl">Now put your own under it</h2>
            <label htmlFor="news" className="mt-4 block text-lg text-soft">Paste an article, or the paragraph that worries you.</label>

            <div className="relative mt-8 overflow-hidden rounded-3xl">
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
                className={`tint block w-full resize-y rounded-3xl border-2 bg-paper p-5 font-news text-xl leading-relaxed outline-none focus:border-filter md:p-8 md:text-2xl md:leading-relaxed ${error ? "border-filter" : "border-transparent"}`}
              />
              {loading && <span aria-hidden="true" className="glass scan absolute h-32 w-32 rounded-full opacity-80 mix-blend-multiply" />}
            </div>
            <div aria-live="polite">{error && <p id="news-error" className="mt-3 font-semibold text-filter">{error}</p>}</div>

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
                  className="min-h-11 font-semibold underline decoration-filter decoration-2 underline-offset-4 hover:text-filter"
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
                className="tint min-h-14 w-full rounded-full bg-filter px-8 text-lg font-bold text-white hover:bg-ink sm:w-auto"
              >
                {loading ? "Reading it now" : `Read it as ${roleOf(role).as}`}
              </button>
            </div>
          </form>
        </section>

        <div ref={out} className="scroll-mt-6 px-3 pt-6 md:px-6" aria-live="polite">
          {reading && (
            <div data-role={reading.role} className="mx-auto max-w-[84rem]">
              <Reading key={`${reading.role}${reading.text}`} result={reading.result} role={reading.role} />
            </div>
          )}
        </div>
      </main>

      <footer className="mx-auto flex max-w-[84rem] flex-wrap justify-between gap-3 px-5 py-14 text-soft md:px-10">
        <p>ImpactLens, by Akash Lakhwan and Ayush Bansal</p>
        <a className="font-semibold text-ink underline underline-offset-4" href="https://github.com/SUPREME-AKASH-DEVELOPER/impact-lens-ai">Source on GitHub</a>
      </footer>
    </div>
  );
};

export default Index;
