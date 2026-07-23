export default function Home() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "4rem auto", padding: "0 1rem" }}>
      <h1>Prebit App Template</h1>
      <p>
        This is the official Next.js starter for building Prebit Partner API apps. See <code>README.md</code> for
        setup, or start the install flow directly:
      </p>
      <p>
        <a href="/api/oauth/start">Install this app on a store →</a>
      </p>
      <p>Webhook receiver: <code>POST /api/webhooks</code>.</p>
    </main>
  );
}
