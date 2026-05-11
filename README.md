# deno-http-server

> This is an old project from early in my time with Deno, before I discovered Fresh. It is archived and no longer active.

A simple HTTP file server written in JavaScript for the Deno runtime. Serves static files out of a `wwwroot/` directory with a custom 404 page.

## How to run

```sh
deno task dev
```

## Structure

- `server.js` - Server entry point
- `wwwroot/` - Static files served by the server
- `404.html` - Custom not found page
- `deno.json` - Deno config and task runner

Made as a learning exercise.
