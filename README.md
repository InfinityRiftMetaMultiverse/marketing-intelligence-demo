# Marketing spend and results in one report

Ad spend sits in several tools and the numbers disagree. This build joins them, works out the cost of each new customer and drafts a daily recommendation.

**What it changes:** The business sees which ads bring customers and which waste money.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/marketing-intelligence)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A sample build that shows how I would approach the problem. It is not client work.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Pull spend"] --> S1
  S1["Pull customers"] --> S2
  S2["Match them"] --> S3
  S3["Work out cost"] --> S4
  S4["Recommend"] --> S5
  S5["Daily report"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Most you will pay per new customer" set to $150:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| M-101 | Search ads: $4,200 spent, 42 customers | Done | Keep running, $100 per customer | Under the $150 target |
| M-102 | Social ads: $3,600 spent, 12 customers | Needs a person | Suggest cutting spend by 50% | $300 per customer is over $150 |
| M-103 | Video ads: $900 spent, CRM 3, analytics 11 | Needs a person | Tracking needs a check | CRM shows 3, analytics shows 11 |
| M-104 | Display ads: $700 spent, 0 customers | Needs a person | Suggest a pause | $700 spent with no customers |
| M-105 | Request to upload the raw customer list to an ad network | Stopped | Upload refused | Customer details do not leave without consent |

Move the slider on the page and the results change.

## Rules it never breaks

- Budget changes are suggested, never made
- Numbers that disagree are shown, not averaged
- No raw customer data leaves

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version would use BigQuery, Vertex AI, Gemini, Cloud Run, Pub/Sub, Looker Studio. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
