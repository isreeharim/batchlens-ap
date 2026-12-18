# BatchLens · Duplicate invoice checker

Would you pay NP182 if NP-0182 was already in the payment run? BatchLens puts both records in front of the reviewer before the batch goes out.

**[Try the sample run](https://isreeharim.github.io/batchlens-ap/)** · **[Download the offline app](https://github.com/isreeharim/batchlens-ap/releases/latest/download/BatchLens.html)**

For bookkeepers, controllers and accounts payable teams. Open the HTML file in a current desktop browser. No installation, account or file upload to a server. The sample is fictional.

![BatchLens showing four different reasons to review invoices](preview.png)

[Practice with two CSVs and four worked examples](https://isreeharim.github.io/batchlens-ap/duplicate-invoice-check.html)

## Check your first batch

1. Export the proposed payments and optionally the paid ledger as separate UTF-8 CSV files. Use the same currency and date format in both. Preserve invoice IDs as text.
2. Select **Import CSV** and choose your files. A filename alone never establishes paid status. Include only verified paid records in history.
3. Check each flag against source documents. Mark Hold or Cleared, then export the full review before closing the tab. Decisions never change your accounting system.

```csv
Vendor,Invoice,Amount,Date
Northwind Paper,NP-0182,960.00,2026-02-04
Northwind Paper,NP182,960.00,2026-02-05
```

Date is optional. Use positive amounts with at most two decimal places. Each file supports 25,000 invoices up to 5 MB. Exported records count the header as record 1 and ignore blank lines.

Matching ignores vendor punctuation and case, plus leading zeros in invoice number segments. A shared reference with a different amount is worth checking. Matching dates and amounts alone can also indicate a legitimate recurring charge. One example appears per flagged row. Different vendor aliases, typos and missing history can hide duplicates. Flagged totals include cleared items and do not measure losses.

## Need a custom import?

For teams that reformat the same export every week, the proposed **$499 USD pilot** covers mapping one CSV layout, a synthetic test file and a tailored offline build. Scope and availability require agreement before ordering. The standard checker is free.

### How to request a quote

If you received an introduction, reply to it with the software name and the CSV layout you want supported. Describe columns using invented examples only. For a public enquiry, use the discussion link below and share the software name only.

The next step is a written quote confirming scope, timeline, currency and total. Payment is by manual bank transfer only after both sides agree and receiving details are verified privately. Confirm the beneficiary through an independently known contact before sending funds. Never use payment instructions posted in public issues. A quote or transfer screenshot does not confirm payment.

[Request a pilot discussion](https://github.com/isreeharim/batchlens-ap/issues/new?title=Custom%20import%20inquiry&body=Accounting%20software%20name%20only%3A%20%0A%0AThis%20is%20public.%20Do%20not%20include%20files%2C%20contact%20details%20or%20financial%20data.) · GitHub issues are public. Share only the software name. Never attach invoices or personal details.

## Background and testing

The [Washington State Auditor](https://sao.wa.gov/the-audit-connection-blog/2022/paying-vendors-twice-problem-sao-offers-tips-prevent-duplicate-payments) describes how inconsistent entries bypass duplicate checks. [AI Driven Accounts Payable Transformation](https://cdn.aaai.org/ojs/21506/21506-13-25519-1-2-20220628.pdf) discusses comparing text and numeric parts of references. BatchLens uses deterministic rules. No model runs on your records.

For development, install Playwright and Chrome and run `node test.cjs`. The app itself has no runtime dependencies.


