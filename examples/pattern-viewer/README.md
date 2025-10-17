# Pattern Viewer Example

This lightweight web project demonstrates one way to explore the curated links in
`awesome-design-patterns`. It renders a subset of the catalog from a `patterns.json`
file and offers a friendly UI for browsing the resources.

## Getting started

1. Ensure you have a recent version of [Node.js](https://nodejs.org) installed.
2. Serve the directory with any static file server. A convenient option that ships
   with Node.js is [`npx serve`](https://www.npmjs.com/package/serve):

   ```bash
   cd examples/pattern-viewer
   npx serve .
   ```

3. Navigate to the URL printed in the terminal (by default http://localhost:3000).
   The viewer will automatically load `patterns.json` and render the cards.

If you prefer Python, you can achieve the same thing with:

```bash
cd examples/pattern-viewer
python3 -m http.server 3000
```

Then visit http://localhost:3000 in your browser.

## Customising the data

The viewer reads from `patterns.json`. You can swap the sample entries with
any subset of links from the main README or your own references.

Each category supports three fields:

```json
{
  "name": "Category title",
  "description": "Shown beneath the title.",
  "items": [
    {
      "title": "Resource name",
      "url": "https://example.com",
      "summary": "Optional description that appears under the link."
    }
  ]
}
```

Reload the page or press the **Reload Data** button to see the latest changes.

## Why a local server?

Modern browsers prevent `fetch` from loading local files via the `file://` protocol.
Running a tiny static server bypasses the restriction and is a good habit when
experimenting with HTML demos.

## Next steps

- Extend `patterns.json` with more categories from the main list.
- Add filters or search (for example by pattern name or technology stack).
- Use this project as a staging ground for implementing the patterns and linking to
  runnable demos in the future.
