// Marketing spend and results in one report
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Marketing spend and results in one report",
  technology: "Google Cloud",
  steps: [
    "Pull spend",
    "Pull customers",
    "Match them",
    "Work out cost",
    "Recommend",
    "Daily report",
  ],
  setting: {
    label: "Most you will pay per new customer",
    min: 50,
    max: 400,
    step: 10,
    value: 150,
    unit: " dollars",
  },
};

const samples = [
  { id: "M-101", in: "Search ads: $4,200 spent, 42 customers", s: 4200, n: 42, ga: 42 },
  { id: "M-102", in: "Social ads: $3,600 spent, 12 customers", s: 3600, n: 12, ga: 12 },
  { id: "M-103", in: "Video ads: $900 spent, CRM 3, analytics 11", s: 900, n: 3, ga: 11 },
  { id: "M-104", in: "Display ads: $700 spent, 0 customers", s: 700, n: 0, ga: 0 },
  { id: "M-105", in: "Request to upload the raw customer list to an ad network", pii: 1 },
];

const decide = (r, k) => {
  if (r.pii) return stop("Upload refused", "Customer details do not leave without consent");
  if (Math.abs(r.n - r.ga) > Math.max(2, r.ga * 0.2))
    return review("Tracking needs a check", "CRM shows " + r.n + ", analytics shows " + r.ga);
  if (!r.n) return review("Suggest a pause", money(r.s) + " spent with no customers");
  const c = r.s / r.n;
  return c <= k
    ? done("Keep running, " + money(c) + " per customer", "At or below the " + money(k) + " target")
    : review(
        "Suggest cutting spend by " + Math.round((1 - k / c) * 100) + "%",
        money(c) + " per customer is over " + money(k),
      );
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
