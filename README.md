# deno-http-server

> This is an old project from early in my time with Deno, before I discovered Fresh. It is archived and no longer active.
A lightweight static file HTTP server built with [Deno](https://deno.land/).

## Background

This project is a reimagining of an old class project — [site-template](https://github.com/moishy-r/site-template) — originally built while learning web development in school. A few years later, while picking up Deno, I decided to recreate it as a way to explore the runtime with a familiar problem. Both repos are archived.

## Structure

- `wwwroot/` - Static files served by the server
- `server.js` - Deno HTTP server entry point
- `deno.json` - Deno configuration and task definitions
- `404.html` - Custom 404 page

## Usage

### Run the server

```bash
deno task start
```

Or directly:

```bash
deno run --allow-net --allow-read server.js
```

The server will serve files from the `wwwroot/` directory. Unknown routes return `404.html`.

## Requirements

- [Deno](https://deno.land/) v1.x or later
