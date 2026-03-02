import sharedStyles from "./sharedStyles";

export default function Home() {
  return (
    <main style={sharedStyles.main}>
      <div style={sharedStyles.container}>
        <header style={sharedStyles.header}>
          <h1 style={sharedStyles.h1}>Routine Builder</h1>
          <p style={sharedStyles.lead}>
            Build better habits and routines. Simple. Powerful. Yours.
          </p>
        </header>
        <nav style={{ marginBottom: 32 }}>
          <a href="/privacy" style={sharedStyles.link}>Privacy Policy</a>
          <a href="/help" style={{ ...sharedStyles.link, marginLeft: 16 }}>Help</a>
        </nav>
      </div>
    </main>
  );
}
