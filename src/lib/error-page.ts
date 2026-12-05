export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Server error</title>
  </head>
  <body>
    <main>
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. Please try again.</p>
    </main>
  </body>
</html>`;
}
