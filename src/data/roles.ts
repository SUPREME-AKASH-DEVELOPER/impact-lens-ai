export const roles = [
  { id: "student", label: "Student", as: "a student" },
  { id: "salaried", label: "Salaried", as: "a salaried employee" },
  { id: "msme", label: "Small business", as: "a small business owner" },
  { id: "startup", label: "Founder", as: "a startup founder" },
  { id: "investor", label: "Investor", as: "an investor" },
] as const;

export type UserRole = (typeof roles)[number]["id"];
export const roleOf = (id: UserRole) => roles.find((r) => r.id === id)!;

/** Hand-written example for the opening lens. Source: Union Budget speech, 1 February 2025. */
export const example: { news: string; means: Record<UserRole, string> }[] = [
  {
    news: "Income up to ₹12 lakh a year will pay no income tax under the new regime.",
    means: {
      student: "A first job under this line could come home untaxed.",
      salaried: "Add the ₹75,000 standard deduction and your line is ₹12.75 lakh.",
      msme: "Taxed as a sole proprietor? It covers your business income too.",
      startup: "It covers the salary you draw, not the company's profit.",
      investor: "Capital gains taxed at special rates don't get this relief.",
    },
  },
  {
    news: "Credit guarantee cover for micro and small enterprises doubles to ₹10 crore.",
    means: {
      student: "Not much here for you directly.",
      salaried: "Little changes, unless you're planning a business.",
      msme: "You can ask a bank for a bigger loan without collateral.",
      startup: "For startups, the cover goes from ₹10 crore to ₹20 crore.",
      investor: "Banks lending to small firms carry less of the risk.",
    },
  },
  {
    news: "Startups set up before 1 April 2030 can still claim the tax holiday.",
    means: {
      student: "Start up after college and you're still inside the window.",
      salaried: "Thinking of leaving to build something? You have time.",
      msme: "Only for companies and LLPs approved as startups.",
      startup: "Three tax-free years out of your first ten, once approved.",
      investor: "Young companies you back may keep more early profit.",
    },
  },
  {
    news: "Medical colleges will add 10,000 seats in the coming year.",
    means: {
      student: "More seats to compete for in the next NEET cycle.",
      salaried: "Child preparing for NEET? The odds ease a little.",
      msme: "Colleges that grow need hostels, food and supplies.",
      startup: "A few thousand more students for health and study tools.",
      investor: "Relevant if you hold hospital or education companies.",
    },
  },
];

/** Passages rather than headlines, so the model has facts to work from. */
export const samples = [
  {
    label: "Income tax, Budget 2025",
    text: "In the Union Budget for 2025-26, the Finance Minister announced that no income tax will be payable on income up to ₹12 lakh a year under the new tax regime, excluding income taxed at special rates such as capital gains. For salaried taxpayers the limit works out to ₹12.75 lakh because of the ₹75,000 standard deduction.",
  },
  {
    label: "GST rates, September 2025",
    text: "The GST Council approved a simpler rate structure that took effect on 22 September 2025. Most goods and services moved into two slabs of 5% and 18%, replacing the earlier 12% and 28% slabs, with a 40% rate for luxury and sin goods. Individual life and health insurance premiums became exempt from GST.",
  },
  {
    label: "Labour codes, November 2025",
    text: "The central government brought India's four labour codes into effect on 21 November 2025, replacing 29 earlier labour laws. The codes cover wages, industrial relations, social security and workplace safety. They set a uniform definition of wages, require appointment letters, make fixed-term employees eligible for gratuity after one year, and extend social security to gig and platform workers.",
  },
];
