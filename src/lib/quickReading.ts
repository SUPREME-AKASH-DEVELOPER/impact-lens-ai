import type { AnalysisResult } from "@/components/Reading";
import type { UserRole } from "@/data/roles";

/**
 * The built-in reader. It looks for topics it knows and answers with notes written by hand,
 * so it works without an account, a key or a connection. It never invents figures: any number
 * on the page comes from the pasted text itself.
 */
interface Topic {
  name: string;
  match: RegExp;
  means: Record<UserRole, string>;
  soon: string;
  later: string;
  risks: string[];
  helps: string[];
  steps: string[];
}

export const topics: Topic[] = [
  {
    name: "income tax",
    match: /income[- ]tax|tax (?:regime|slab|rebate|return|payer)|standard deduction|\bTDS\b|80C|take-home/gi,
    means: {
      student: "If you don't earn yet, nothing changes today. It decides how much of your first salary you keep, and what gets cut from an internship stipend.",
      salaried: "This moves your take-home pay. Work out your tax under both regimes with the new numbers before you tell your employer which one you want.",
      msme: "If you run a proprietorship, your business profit is taxed as your own income, so this reaches your business directly. A company or partnership is taxed separately.",
      startup: "It changes tax on the salary you and your team draw, not on the company's profit. It can also make your pay offers worth a little more in hand.",
      investor: "Check whether it covers capital gains. Gains taxed at special rates are often left out of slab changes and rebates.",
    },
    soon: "Payroll teams update the tax they deduct each month, usually from the start of the financial year the change applies to.",
    later: "Rules like this are revisited in most Budgets, so treat it as the rule for now and not for good.",
    risks: ["Choosing a regime out of habit and paying more than you need to", "Missing income the change doesn't cover, such as capital gains"],
    helps: ["More money in hand if your income falls inside the change", "A good moment to tidy up proofs and declarations"],
    steps: ["Compare both regimes on the Income Tax Department's calculator", "Check which financial year the change applies to", "Tell payroll your choice before their cut-off"],
  },
  {
    name: "GST",
    match: /\bGST\b|goods and services tax|input (?:tax )?credit|e-?invoic|e-?way bill/gi,
    means: {
      student: "You'll notice it in prices: food, travel, gadgets, coaching. Look at the final bill, because shops don't always pass a cut on straight away.",
      salaried: "Your monthly spending shifts a little. If you're planning a big purchase, check its new rate before you buy.",
      msme: "Your billing software, price tags and input credit all need checking against the new rates, line by line.",
      startup: "Update the tax rates in your checkout and invoices, and check contracts where the price was agreed with tax included.",
      investor: "Watch companies that sell to everyday buyers. Lower rates can raise sales, and higher rates can squeeze margins.",
    },
    soon: "Prices and invoices change from the date the new rate applies. Stock bought at the old rate causes most of the confusion.",
    later: "Fewer rates mean fewer disputes over which one applies, once the changeover settles.",
    risks: ["Charging the old rate after the change and paying the difference yourself", "Old stock with old price labels"],
    helps: ["Lower prices where the rate has dropped", "Simpler invoices where rates have merged"],
    steps: ["Look up the new rate for what you buy or sell", "Check the date it starts from", "Keep invoices from both sides of that date"],
  },
  {
    name: "work and labour law",
    match: /labou?r (?:code|law)|minimum wage|gratuity|provident fund|\bEPFO?\b|\bESIC?\b|gig work|fixed-term|appointment letter|layoff|working hours/gi,
    means: {
      student: "It shapes your first contract. Ask for a written appointment letter and read what counts as wages in it.",
      salaried: "Look at how your pay is split. When more of it counts as wages, provident fund and gratuity go up and monthly take-home can dip.",
      msme: "Your pay structure, contracts and registers may need updating. The cost of each employee can rise even if salaries don't.",
      startup: "Review offer letters, contractor agreements and how much of the pay you offer is allowances.",
      investor: "Companies with many workers carry most of the cost. Look for it in their next few quarterly results.",
    },
    soon: "Employers rewrite contracts and pay slips. Exact dates often depend on state rules, so they can differ from one state to the next.",
    later: "More of the workforce gets written contracts and retirement savings.",
    risks: ["A lower take-home figure that comes as a surprise", "Different start dates in different states"],
    helps: ["Bigger retirement savings", "Clearer written terms at work"],
    steps: ["Read the wages line on your pay slip or in your pay structure", "Check whether your state has issued its rules", "Get any change to terms in writing"],
  },
  {
    name: "interest rates and loans",
    match: /repo rate|interest rate|\bRBI\b|reserve bank|basis points|\bEMI\b|home loan|lending rate|monetary policy/gi,
    means: {
      student: "An education loan on a floating rate follows this. Moratorium interest does too, so a small change adds up over a course.",
      salaried: "If your home loan is on a floating rate, your EMI or your loan's length will follow this. Ask your bank which of the two it changes.",
      msme: "Working capital and term loans tied to an outside benchmark move with it. That is worth a call to your bank, because old loans are often on older rates.",
      startup: "Debt gets cheaper or dearer, and so does investors' patience. Check how long your cash lasts under both.",
      investor: "Bond prices move the opposite way to rates. Banks, housing and vehicle companies usually react first.",
    },
    soon: "Loans linked to the repo rate are usually reset within about three months. Deposit rates tend to follow more slowly.",
    later: "Rates move in cycles. A loan of fifteen or twenty years will see several of them.",
    risks: ["Staying on an old, higher rate because nobody asked", "Borrowing up to the limit when rates are low"],
    helps: ["A chance to renegotiate or move a loan", "A reason to compare fixed deposits again"],
    steps: ["Find out what your loan's rate is linked to and when it resets", "Ask your bank for its rate for new customers", "Put any EMI saving towards the principal"],
  },
  {
    name: "prices and fuel",
    match: /inflation|\bCPI\b|petrol|diesel|\bLPG\b|crude|fuel price|cost of living|food prices|electricity tariff/gi,
    means: {
      student: "Rent, mess bills and travel feel it first. A monthly budget written two years ago is probably out of date.",
      salaried: "If prices rise faster than your increment, your pay has shrunk. That's a fair point to bring to a salary review.",
      msme: "Transport and raw materials move before you can change your prices. Check which quotes you've promised to hold.",
      startup: "Delivery, travel and cloud bills creep up. Look at your cost per order before you look at growth.",
      investor: "Companies that can raise prices without losing customers cope best. Cash loses value fastest.",
    },
    soon: "Fuel reaches transport costs within days, and shop prices within weeks.",
    later: "Steady price rises push up wages and interest rates as well.",
    risks: ["Fixed-price promises made before the change", "Savings that earn less than prices rise"],
    helps: ["A reason to renegotiate supplier and rent terms", "Lower running costs if prices are falling"],
    steps: ["List the three costs that moved most this year", "Check any quote or contract with a fixed price", "Compare your savings rate with the inflation figure"],
  },
  {
    name: "education and exams",
    match: /\bNEET\b|\bJEE\b|\bCUET\b|\bUGC\b|\bNEP\b|\bCBSE\b|scholarship|medical (?:seat|college)|universit|entrance exam|syllabus|admission/gi,
    means: {
      student: "This one is about you. Check the official notice for the year it starts, because rules often begin with the next batch and not yours.",
      salaried: "If you have a child studying, it can change fees, timing or which exams matter. It may also open a course you could take yourself.",
      msme: "Hostels, transport, books and food near campuses feel changes in student numbers quickly.",
      startup: "New rules create new questions, and students look for someone to answer them clearly.",
      investor: "Look at education, coaching and hospital companies, and at how much of their income depends on the old rules.",
    },
    soon: "Expect notices, revised forms and shifted dates before anything changes in a classroom.",
    later: "More seats or new formats change how hard it is to get in, over two or three admission cycles.",
    risks: ["Planning from a news report instead of the official notice", "Coaching sold on fear of the change"],
    helps: ["More routes into a course", "Scholarships that few people apply for in the first year"],
    steps: ["Find the notice on the exam body's own website", "Write down the first batch it applies to", "Note every date in one place"],
  },
  {
    name: "small business support",
    match: /\bMSMEs?\b|small (?:business|enterprise)|micro(?:,| and| enterprises)|credit guarantee|collateral|udyam|mudra|delayed payment/gi,
    means: {
      student: "Useful if your family runs a shop or a small unit, or if you'd rather start something than apply for something.",
      salaried: "Little changes for your job, but it matters if someone at home runs a business or you plan to start one.",
      msme: "This is meant for you. Your Udyam registration is usually the key, so make sure its details are current.",
      startup: "You may qualify as a small enterprise too. Registering as one can open cheaper credit alongside startup schemes.",
      investor: "Banks and lenders that serve small firms take on more business, with part of the risk covered.",
    },
    soon: "Schemes take effect once banks receive their instructions, which can lag the announcement by weeks.",
    later: "Easier credit helps firms that already have steady orders the most.",
    risks: ["Borrowing because it's available and not because there's an order to fill", "Agents who charge for a form that is free"],
    helps: ["Loans with less collateral", "Priority in some government buying"],
    steps: ["Check your Udyam details are current", "Ask your bank which scheme it already offers", "Keep twelve months of statements and returns ready"],
  },
  {
    name: "startups",
    match: /start-?ups?\b|\bDPIIT\b|angel tax|venture|incubat|fund of funds|80-?IAC/gi,
    means: {
      student: "It lowers the cost of trying. College incubators are often the easiest door into schemes like this.",
      salaried: "If you've been thinking about leaving to build something, check your window and your notice period together.",
      msme: "Only helps if you're recognised as a startup, which has limits on age, turnover and type of company.",
      startup: "This is meant for you. Recognition by DPIIT is the step most benefits depend on, so do that first.",
      investor: "It affects what you can put into young companies and how your gains from them are treated.",
    },
    soon: "Forms and eligibility notes follow the announcement. Until they appear, details are guesses.",
    later: "Tax breaks only help once there is profit, so cash matters more in the first years.",
    risks: ["Building the plan around a benefit you may not qualify for", "Missing a yearly filing and losing recognition"],
    helps: ["Lower costs in the first few years", "A stronger case when you raise money"],
    steps: ["Check if your company is recognised by DPIIT", "Note the date by which you must be incorporated", "Ask your accountant about yearly filings"],
  },
  {
    name: "markets and savings",
    match: /capital gains|mutual fund|\bSEBI\b|sensex|nifty|\bSIPs?\b|stock market|dividend|\bIPO\b|fixed deposit|small savings|\bPPF\b/gi,
    means: {
      student: "If you've started a small SIP, one announcement isn't a reason to stop it. Learn what the rule changes before you act.",
      salaried: "Check funds, provident fund and deposits together. A change to one can make another the better home for new savings.",
      msme: "Look at where spare business cash sits, and how income from it is taxed.",
      startup: "It affects how your stock options and your early investors' gains are treated.",
      investor: "Check the date it applies from. Gains before and after that date can be taxed differently.",
    },
    soon: "Prices react on the day. Rules usually apply from a set date, and older holdings are sometimes protected.",
    later: "Costs and tax compound just as returns do, so small rate changes matter over ten years.",
    risks: ["Selling in a hurry because of a headline", "Confusing the announcement date with the start date"],
    helps: ["A good moment to review what you hold and why", "Clearer rules on fees or disclosures"],
    steps: ["Find the start date and whether old holdings are protected", "List what you own that it touches", "Speak to a registered adviser before a large move"],
  },
  {
    name: "health and insurance",
    match: /health insurance|life insurance|\bIRDAI\b|ayushman|hospital|medicine price|premium/gi,
    means: {
      student: "See whether you're on a parent's policy, and until what age it covers you.",
      salaried: "Compare your employer's cover with your own policy. Office cover ends on the day you leave.",
      msme: "Group cover for even a small team may cost less than you expect, and it helps people stay.",
      startup: "Health cover is one of the first things candidates ask about. Changes in price or tax affect your offers.",
      investor: "Insurers, hospitals and drug makers react differently. More people covered isn't always more profit.",
    },
    soon: "Premiums usually change at your next renewal and not in the middle of a policy.",
    later: "Medical costs rise faster than most prices, so cover that was enough five years ago may not be now.",
    risks: ["Letting a policy lapse while waiting for a better price", "Skipping the list of exclusions"],
    helps: ["Lower cost of cover where tax or premiums fall", "A reason to raise an old, small cover"],
    steps: ["Note your renewal date", "Read the waiting periods and room-rent limit", "Ask your insurer in writing what changes for you"],
  },
];

const sentences = (text: string) => text.replace(/\s+/g, " ").match(/[^.!?]+(?:[.!?](?=\S)[^.!?]*)*[.!?]*/g)?.map((s) => s.trim()).filter((s) => s.length > 20) ?? [];

/** Returns null when the text has none of the topics above. */
export function quickReading(text: string, role: UserRole): AnalysisResult | null {
  const found = topics
    .map((t) => ({ t, hits: text.match(t.match)?.length ?? 0 }))
    .filter((x) => x.hits)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 2)
    .map((x) => x.t);
  if (!found.length) return null;

  // The summary is the pasted text's own sentences: the ones with the most topic words and figures.
  const all = sentences(text);
  const best = all
    .map((s, i) => ({ s, i, score: found.reduce((n, t) => n + (s.match(t.match)?.length ?? 0) * 2, 0) + (s.match(/₹|%|\d/g)?.length ? 1 : 0) + (i === 0 ? 1.5 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.s);
  const [first, second] = found;
  const pick = (key: "risks" | "helps" | "steps") => [...first[key], ...(second?.[key].slice(0, 1) ?? [])];
  return {
    topics: found.map((t) => t.name),
    summary: (best.length ? best : all.slice(0, 2)).join(" ") || text.slice(0, 280),
    personalizedImpact: first.means[role],
    alsoImpact: second?.means[role],
    shortTermEffects: first.soon,
    longTermEffects: first.later,
    risks: pick("risks"),
    opportunities: pick("helps"),
    actionableSteps: pick("steps"),
  };
}
