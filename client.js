// community_demo, the Tesserae widget catalog's hello-world. Renders
// a configurable greeting + the current local time + an attribution
// line. Ships through the audit-only marketplace as the catalog's
// first community submission, so the install pipeline has at least
// one non-bundled widget to prove itself against.
//
// Pure inline CSS / DOM, no network, no setInterval. The composer
// re-renders the widget on every push, so a static read of the
// current time is sufficient for the daily refresh pattern most
// e-ink dashboards run on.

export default function render(shadow, ctx) {
  const opts = (ctx && ctx.cell && ctx.cell.options) || {};
  const greeting = opts.greeting || "Hello from the catalog!";
  const showTime = opts.show_time !== false;

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  shadow.innerHTML = `
    <style>
      :host { display: block; height: 100%; width: 100%; }
      .w {
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        padding: 1.5rem;
        background: var(--surface, #fff);
        color: var(--fg, #111);
        font-family: var(--font, system-ui, -apple-system, sans-serif);
        text-align: center;
        box-sizing: border-box;
      }
      .hello {
        font-size: clamp(1.2rem, 5vw, 3rem);
        font-weight: 700;
        line-height: 1.15;
        color: var(--accent-1, var(--fg, currentColor));
      }
      .time {
        font-size: clamp(2rem, 9vw, 5rem);
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.04em;
        line-height: 1;
      }
      .attribution {
        font-size: 0.78rem;
        color: var(--muted, currentColor);
        margin-top: auto;
        opacity: 0.7;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }
    </style>
    <div class="w">
      <div class="hello">${escapeHtml(greeting)}</div>
      ${showTime ? `<div class="time">${timeStr}</div>` : ""}
      <div class="attribution">community_demo · from the Tesserae widget catalog</div>
    </div>
  `;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}
