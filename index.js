/**
 * Host half: contribute the auto-fade stylesheet as a Web index injection row.
 * This is the same channel the built-in theme plugin uses, so it reaches both
 * the browser-served Web GUI and the desktop shell's late injections.
 */
const CSS = `
@keyframes zio-timeline-dock-autofade {
  0% { opacity: 1; max-height: 120px; }
  70% { opacity: 0; max-height: 120px; }
  100% { opacity: 0; max-height: 0; visibility: hidden; }
}
.timeline-dock:has(> .timeline-dock-bar[data-status="done"]) {
  overflow: hidden !important;
  animation: zio-timeline-dock-autofade 600ms ease 3000ms forwards !important;
}
`

export function apply(ctx) {
  // Listen on the webServer-scoped context so the event's instance-isolation
  // filter admits this listener (same pattern as the built-in theme plugin).
  ctx.inject(['webServer'], (webCtx) => {
    webCtx.on('webserver/index-inject', (table) => {
      table.push({ kind: 'style', text: CSS })
    })
  })
}
