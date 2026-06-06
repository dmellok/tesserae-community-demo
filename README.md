# Community Demo (Tesserae widget)

A hello-world widget for the [Tesserae](https://github.com/dmellok/tesserae)
community widget catalog. Renders a configurable greeting + the current
local time. Exists primarily to prove the marketplace install pipeline
works on a non-bundled widget.

## Install

Settings → Plugins → Browse community widgets → Install on the
"Community Demo" card. Tesserae fetches a pinned release tarball from
this repo, verifies its sha256, drops it into `plugins/community_demo/`,
and prompts you to restart.

## Options

- **Greeting** (string): the headline text. Defaults to "Hello from the
  catalog!".
- **Show current time** (boolean): toggles the time digits below the
  greeting.

## License

MIT.
