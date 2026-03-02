import React from "react";

type HelpPageProps = {
  supportEmail?: string;
};

export default function HelpPage({ supportEmail = "fitnessroutinebuilder@gmail.com" }: HelpPageProps) {
  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.h1}>Help</h1>
          <p style={styles.lead}>
            Find answers about your data, calendar exports, and how to delete your account.
          </p>
        </header>

        <section style={styles.section} aria-labelledby="delete-account">
          <h2 id="delete-account" style={styles.h2}>Delete your account & data</h2>

          <div style={styles.card}>
            <h3 style={styles.h3}>In the mobile app</h3>
            <ol style={styles.ol}>
              <li>Open <strong>Settings</strong>.</li>
              <li>Scroll to <strong>Danger Zone</strong>.</li>
              <li>Tap <strong>Delete account</strong>.</li>
              <li>Confirm the deletion when prompted.</li>
            </ol>

            <p style={styles.p}>
              This permanently deletes your account and associated data from our servers (for example: routines,
              workout logs, and settings). This action can’t be undone.
            </p>

            <div style={styles.note} role="note">
              <strong>Calendar exports:</strong> If you previously exported workouts to your device calendar,
              the app will attempt to remove those events during deletion. If calendar permission is denied or
              was revoked, some device calendar entries may remain.
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.h3}>What gets deleted</h3>
            <ul style={styles.ul}>
              <li>Your account (authentication record)</li>
              <li>Your app data stored on our servers (workouts, routines, logs, preferences)</li>
              <li>Synced/export tracking data (used to manage calendar exports)</li>
            </ul>
          </div>

          <div style={styles.card}>
            <h3 style={styles.h3}>What may remain</h3>
            <ul style={styles.ul}>
              <li>
                <strong>Device calendar events</strong> if the app can’t access the calendar (permission denied) or if
                events were created outside the app
              </li>
              <li>
                <strong>Backups on your device</strong> (for example OS backups) until they expire or are removed by you
              </li>
            </ul>
          </div>

          <div style={styles.card}>
            <h3 style={styles.h3}>Need help?</h3>
            <p style={styles.p}>
              If you can’t access the app to delete your account, contact{" "}
              <a href={`mailto:${supportEmail}`} style={styles.link}>
                {supportEmail}
              </a>{" "}
              with your account email and request account deletion.
            </p>
          </div>
        </section>

        <section style={styles.section} aria-labelledby="privacy">
          <h2 id="privacy" style={styles.h2}>Privacy</h2>
          <p style={styles.p}>
            We only use your data to provide the app’s features. Account deletion removes your personal data from our
            production systems, subject to any legal retention requirements.
          </p>
        </section>

        <footer style={styles.footer}>
          <p style={styles.footerText}>
            Last updated: {new Date().toISOString().slice(0, 10)}
          </p>
        </footer>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
    background: "#0b1220",
    color: "#e5e7eb",
    minHeight: "100vh",
    padding: "40px 16px",
  },
  container: {
    maxWidth: 860,
    margin: "0 auto",
  },
  header: {
    marginBottom: 28,
  },
  h1: {
    fontSize: 34,
    margin: "0 0 8px 0",
    letterSpacing: -0.4,
  },
  lead: {
    margin: 0,
    color: "#cbd5e1",
    lineHeight: 1.6,
  },
  section: {
    marginTop: 22,
  },
  h2: {
    fontSize: 22,
    margin: "0 0 12px 0",
  },
  card: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  h3: {
    fontSize: 16,
    margin: "0 0 10px 0",
  },
  p: {
    margin: "10px 0 0 0",
    color: "#d1d5db",
    lineHeight: 1.65,
  },
  ol: {
    margin: "0 0 0 18px",
    color: "#d1d5db",
    lineHeight: 1.7,
  },
  ul: {
    margin: "0 0 0 18px",
    color: "#d1d5db",
    lineHeight: 1.7,
  },
  note: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    background: "rgba(59, 130, 246, 0.16)",
    border: "1px solid rgba(59, 130, 246, 0.35)",
    color: "#e5e7eb",
    lineHeight: 1.6,
  },
  link: {
    color: "#93c5fd",
  },
  footer: {
    marginTop: 28,
    paddingTop: 18,
    borderTop: "1px solid rgba(255,255,255,0.12)",
  },
  footerText: {
    margin: 0,
    color: "#94a3b8",
    fontSize: 12,
  },
};