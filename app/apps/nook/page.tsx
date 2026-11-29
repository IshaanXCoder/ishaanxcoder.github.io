import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TopBar from "@/components/TopBar";
import styles from "../apps.module.css";

export const metadata: Metadata = {
  title: "Nook — focus and planning in your Mac menu bar | Ishaan Kesarwani",
  description: "A small, free Mac menu bar app for an ADHD brain: what’s now, what’s next, what have I done. Tasks, focus sessions, today’s calendar, a streak grid, and blocks that keep distracting apps and sites shut.",
  robots: { index: false, follow: false },
};

const features = [
  ["Now, next, done", "The menu bar shows a progress ring and time left during a focus session, and your next calendar event the rest of the time."],
  ["Tasks and quick capture", "Press ⌥Space from anywhere to jot a task into the Inbox. Pull one into Today when you’re ready for it."],
  ["Today’s calendar", "A timeline of today’s events from every account in System Settings → Internet Accounts, with alerts at 10, 5 and 1 minute and a Join button for calls. Read-only; no Google login."],
  ["Streak grid", "A year of small squares that fill in as you get things done. No “streak lost” messages, ever."],
  ["Blocks", "Schedule time when chosen apps hide themselves and chosen sites redirect to a calm “Not now.” page. Easy lets you stop anytime; Harder makes each break wait a little longer than the last."],
  ["Light by design", "About 2 MB on disk and 14 MB of memory, with no background polling. Everything stays on your Mac."],
];

export default function NookPage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <main className={`page ${styles.page}`}>
        <TopBar back />
        <Link className={styles.back} href="/apps/">← All apps</Link>
        <header className={styles.productHero} id="main">
          <div>
            <h1>Nook</h1>
            <p className={styles.tagline}>What’s now, what’s next, what have I done.</p>
            <p className={styles.productDescription}>A quiet focus and planning app that lives in the Mac menu bar, built for an ADHD brain. It also keeps distracting apps and sites closed while you work.</p>
            <a className="btn btn--primary" href="/downloads/Nook-0.1.0-macos-arm64.zip" download>
              <svg className="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5" /></svg>
              Download for Mac
            </a>
            <p className={styles.release}>v0.1 · 1.5 MB ZIP · Free · Early build<br />Apple silicon (M1 or newer) · macOS 14+</p>
          </div>
          <figure className={styles.productPreview}>
            <Image className={styles.appIcon} src="/images/nook-icon.png" width={512} height={512} alt="Nook’s icon" priority />
            <figcaption>A small corner to work from.</figcaption>
          </figure>
        </header>

        <section className="section" aria-labelledby="features-heading">
          <h2 className="section__title" id="features-heading">What’s inside</h2>
          <dl className={styles.features}>
            {features.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
          </dl>
        </section>

        <section className="section" id="install" aria-labelledby="install-heading">
          <h2 className="section__title" id="install-heading">Getting started</h2>
          <ol className={styles.steps}>
            <li>Download and unzip Nook. Drag <strong>Nook.app</strong> into <strong>Applications</strong>, then open it. It sets itself to open at login (you can turn that off in Settings).</li>
            <li>Allow <strong>Notifications</strong> when asked, for session ends and event alerts.</li>
            <li>Click <strong>Connect calendar</strong> to show today’s events. Nook only reads them.</li>
            <li>For blocks, turn on <strong>Accessibility</strong> from Nook’s Settings, and allow <strong>Automation</strong> for your browser when macOS asks. Nook uses these to see and redirect the current tab.</li>
          </ol>
          <div className={styles.installNote}>
            <p>This is a personal build and isn’t notarized by Apple. If macOS blocks it and you trust this download, use <strong>System Settings → Privacy &amp; Security → Open Anyway</strong> after trying to open it.</p>
            <p>Per-tab site blocking works in Safari, Chrome, Brave, Edge, Vivaldi and Arc. Firefox, Zen, Opera, Dia and a few others can’t report their tabs, so they’re hidden whole while a site block is on.</p>
          </div>
        </section>

        <section className="section" id="escape" aria-labelledby="escape-heading">
          <h2 className="section__title" id="escape-heading">If a block won’t let go</h2>
          <p className={styles.body}>While a block is on, Nook refuses to quit and relaunches itself if killed. That’s the point, but blocking is the newest part of this build. If you ever get stuck, paste this into Terminal:</p>
          <pre className={styles.body} style={{ overflowX: "auto" }}><code>{`launchctl bootout gui/$(id -u)/app.nook.mac
rm -f ~/Library/Application\\ Support/Nook/blocking.flag
pkill -x Nook`}</code></pre>
          <p className={styles.body}>To uninstall completely, run those three, then delete <code>~/Library/LaunchAgents/app.nook.mac.plist</code>, <code>~/Library/Application Support/Nook</code> and the app.</p>
        </section>

        <section className="section" aria-labelledby="story-heading">
          <h2 className="section__title" id="story-heading">Why I made it</h2>
          <div className={styles.story}>
            <p>I wanted one place that tells me what to do now, what’s coming up, and what I’ve already done, without opening a full planner. Apps like <a href="https://sheltered.app/">Sheltered</a> showed me how good that can feel in the menu bar, but I also wanted it free and, soon, on my iPhone and iPad.</p>
            <p>So Nook is my own take on the idea, written from scratch with Apple frameworks only. No shared code or assets, and no affiliation.</p>
          </div>
        </section>

        <section className={styles.limits} aria-labelledby="limits-heading">
          <h2 id="limits-heading">A few rough edges</h2>
          <p>This is an early build. Blocking works on my Mac but hasn’t been through much testing yet, so keep the commands above handy. There’s no sync between devices, and the iPhone and iPad apps are still to come.</p>
          <p>Nook isn’t sandboxed: blocking needs Accessibility and browser Automation, which the Mac App Store doesn’t allow. Your data stays on your Mac.</p>
        </section>

        <footer className="footer">
          <p>Something feel off? <a href="mailto:kesarwaniishaan4@gmail.com?subject=Nook%20feedback">Send me a note.</a></p>
          <Link href="/apps/">All apps</Link>
          <Link href="/">Portfolio</Link>
        </footer>
      </main>
    </>
  );
}
