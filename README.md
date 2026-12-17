# Channel performance

**Infinity Rift**  ·  Marketing spend and results in one report

[Interactive demo](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/marketing-intelligence) &nbsp; · &nbsp; [Walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/marketing-intelligence#v) &nbsp; · &nbsp; [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

![Acquisition cost at the default setting](docs/preview.png)

Compare ad spend per customer with your target.

## Try a decision

Set **Most you will pay per new customer** to **$50**, then **$400**. Follow **M-101** in the results.

| Setting | Decision | Reason |
|---|---|---|
| $50 | Suggest cutting spend by 50% | $100 per customer is over $50 |
| $400 | Keep running, $100 per customer | At or below the $400 target |

## Publication history

Published as a public recreation during the week of December 14, 2026. The commit history starts with this portfolio release. This example isolates a workflow pattern from private work. The public scenario and records are illustrative. To respect client NDAs, original repositories, identities, operational records and credentials stay private.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)
