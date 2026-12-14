# react-app

Demo and test site for every `@wawjs/react-*` package and `@wawjs/react-prime`, built from the published versions
and pre-rendered: [react-app.webart.work](https://react-app.webart.work).

| Page         | Package                  |
| ------------ | ------------------------ |
| `/core`      | `@wawjs/react-core`      |
| `/translate` | `@wawjs/react-translate` |
| `/prime`     | `@wawjs/react-prime`     |

## Development

```bash
npm install
npm start          # development server
npm test           # Vitest
npm run build      # browser bundle, pre-render bundle, static HTML in dist/client
npm run preview    # serve dist/client
```

React 19, Vite, React Router, TypeScript, Tailwind 4. How pre-rendering works and how to add a package:
[AGENTS.md](AGENTS.md). Packages: [react-packages](https://github.com/WebArtWork/react-packages),
[react-prime](https://github.com/WebArtWork/react-prime).

## License

MIT
