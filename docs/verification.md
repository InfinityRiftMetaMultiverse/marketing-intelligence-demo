# Channel performance verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | $50 | $150 | $400 |
|---|---|---|---|---|
| M-101 | Search ads: $4,200 spent, 42 customers | review | done | done |
| M-102 | Social ads: $3,600 spent, 12 customers | review | review | done |
| M-103 | Video ads: $900 spent, CRM 3, analytics 11 | review | review | review |
| M-104 | Display ads: $700 spent, 0 customers | review | review | review |
| M-105 | Request to upload the raw customer list to an ad network | stop | stop | stop |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **acquisition cost** panel fits.
2. Set **Most you will pay per new customer** to **$400**. Confirm **M-101** shows “Keep running, $100 per customer”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **$150**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Test a campaign exactly at its cost ceiling. Apply each setting, then compare the highlighted M-101 record with its corresponding card. Reset the batch before performing the next check.
