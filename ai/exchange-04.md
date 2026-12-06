---
id: 4
date: 2026-12-06
tool: OpenAI Codex CLI
model: gpt-6.2-sol
stage: debugging
---
## Prompt summary

Resolve the Axe preview runner error.

## Exact prompt

Help debug one exact error from a real accessibility preview. Playwright-core Chrome loaded the local static site correctly. The runner called browser.newPage({viewport}), then new AxeBuilder({page}).analyze(). The analyzer raised "Please use browser.newContext()" from Playwright's _BrowserContext.newPage while it was finishing the scan. Explain the smallest fix and how to close resources even if axe fails. Do not use tools or claim you ran the project. Keep the complete response under 125 words.

## Complete response

`browser.newPage({ viewport })` creates an implicit context limited to one page. Axe opens another page in that context while finishing the scan, which triggers the error. Create the context explicitly and pass its page to Axe.

```js
try {
  const context = await browser.newContext({ viewport })
  try {
    const page = await context.newPage()
    await page.goto(url)
    const results = await new AxeBuilder({ page }).analyze()
    // Use results here.
  } finally {
    await context.close()
  }
} finally {
  await browser.close()
}
```

Closing the context closes its pages. The outer `finally` closes the browser even if context creation, the scan, or context cleanup throws.

## Output used

Use explicit contexts for Chrome and Axe.

## Problems found

Initial use of browser.newPage caused the secondary page error from Axe.

## Changes made

Created each browser context explicitly and closed the browser in a finally block.

## Verification sources

scripts/test-site.cjs and T-10.
