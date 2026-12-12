# clairbrowser.com

The website for [Clair](https://github.com/clairbrowser/clair), an open-source browser for macOS. Built with [Nuxt](https://nuxt.com) and deployed to GitHub Pages at [clairbrowser.com](https://clairbrowser.com).

## Development

You need the Node version in `.node-version` and [pnpm](https://pnpm.io).

```sh
pnpm install    # install dependencies
pnpm dev        # start the dev server on http://localhost:3000
```

Before pushing, run the checks CI runs:

```sh
pnpm lint          # lint with ESLint
pnpm format:check  # check formatting with Oxfmt
pnpm typecheck     # type check
pnpm generate      # build the static site into .output/public
```

`pnpm format` fixes formatting.

`pnpm preview` serves the generated site locally. A push to `main` deploys it.

## License & Branding

The source code of this site is licensed under the [GNU General Public License v3.0](LICENSE).

### Trademark & Artwork Exception

The Clair Browser name, app icon, and logo assets are **All Rights Reserved** and are not covered by the GPLv3 license. See [`resources/icon/LICENSE`](https://github.com/clairbrowser/clair/blob/main/resources/icon/LICENSE) in the Clair repository for the terms.
