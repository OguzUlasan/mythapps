import type { Metadata } from "next";
import Link from "next/link";
import { Prose, Shell } from "../_components/shell";

const APP_STORE = "https://apps.apple.com/app/id6840414614";
/** Flip to true once Zarola is live on the App Store: the badge becomes the download link. */
const LIVE = false;

export const metadata: Metadata = {
  title: "Zarola: Board Game Rules · Myth Apps",
  description:
    "An AI referee for board games that cites the rulebook, plus score keeping, friend leagues and “what should we play?”.",
};

export default function Zarola() {
  return (
    <Shell>
      <section className="mb-12 rounded-3xl border border-white/10 bg-gradient-to-b from-[#13284B] to-[#0A1A33] p-8">
        <p className="text-sm font-bold uppercase tracking-widest text-[#FF4D47]">Board game companion · iPhone</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-black tracking-tight">Zarola: Board Game Rules</h1>
        <p className="mt-4 text-lg text-zinc-300 max-w-xl">
          Settle the rules argument before it starts. Ask the AI referee and it answers from the rules, citing the
          section it used. Keep score, run a league with your friends and get an answer to “what should we play
          tonight?”.
        </p>
        {LIVE ? (
          <a
            href={APP_STORE}
            className="mt-6 inline-block rounded-2xl bg-[#E10600] px-6 py-3 font-black text-white hover:bg-[#c00500]"
          >
            Download on the App Store
          </a>
        ) : (
          <p className="mt-6 inline-block rounded-2xl border border-white/20 px-6 py-3 font-bold text-zinc-300">
            Coming soon to the App Store
          </p>
        )}
      </section>

      <Prose>
        <h2 id="support">Help &amp; support</h2>
        <h3>How does the referee answer?</h3>
        <p>
          It reads our own summary of that game’s rules and shows which section its answer comes from. It is an AI,
          so it can be wrong, and it is not the publisher’s official ruling. If your table has agreed a house rule,
          your house rule wins.
        </p>
        <h3>How many questions can I ask?</h3>
        <p>
          Everyone gets a few free referee questions every day; the app shows how many you have left. Zarola Pro and
          the Night Pack give unlimited questions, within fair use.
        </p>
        <h3>Can I send a photo of the table?</h3>
        <p>
          Yes, with Pro or an active Night Pack. The photo is used only to answer that question. We don’t store it.
        </p>
        <h3>What is the Night Pack?</h3>
        <p>
          A one-time purchase for a single game night: 24 hours of unlimited referee questions. It does not renew.
        </p>
        <h3>I bought Pro, but it’s not unlocked.</h3>
        <p>
          Use “Restore purchases” in the app with the same Apple ID. To manage or cancel, go to iPhone Settings →
          your name → Subscriptions.
        </p>
        <h3>Something else?</h3>
        <p>
          Email <a href="mailto:hello@mythapps.com?subject=Zarola">hello@mythapps.com</a>. Please include your iPhone
          model, the game and what happened.
        </p>

        <h2 id="privacy">What Zarola stores</h2>
        <p>
          This adds app-specific detail to our <Link href="/privacy">Privacy Policy</Link>. The app is covered by our{" "}
          <Link href="/terms">Terms of Use</Link> and the <Link href="/terms-zarola">Zarola terms</Link>.
        </p>
        <ul>
          <li>
            <strong>No account.</strong> The app uses a random anonymous ID (Firebase Anonymous Authentication). We
            never ask for your name, email or phone number.
          </li>
          <li>
            <strong>Your game data</strong> (Firestore, stored in the EU): the games you play, your scores and the
            players you add, saved under your anonymous ID. Only your app can read it. Our servers also keep records
            of whether you have Pro or a Night Pack and how many free questions you have used today; the app cannot
            change these.
          </li>
          <li>
            <strong>AI referee</strong> (Google Gemini on Google Cloud Vertex AI): your question, and a photo if you
            add one, is sent to Google to produce the answer, together with our rule summary for that game. We don’t
            store your questions or photos; a photo is used only to answer and is then discarded. Google may process
            the request in any region where the model runs, and under Google Cloud’s terms it does not use this data
            to train its models.
          </li>
          <li>
            <strong>Analytics</strong> (Google Analytics for Firebase): events such as “referee question asked” or
            “paywall shown”, with a game or product ID and an app-instance ID. They never include the text of your
            questions.
          </li>
          <li>
            <strong>Crash reports</strong> (Firebase Crashlytics): if the app crashes, a technical report with the
            error, your device model, iOS version and an app-instance ID, so we can fix the bug.
          </li>
          <li>
            <strong>App integrity</strong> (Firebase App Check with Apple App Attest): checks that requests to our
            servers come from the real Zarola app. It does not identify you.
          </li>
          <li>
            <strong>Purchases</strong> (Apple, RevenueCat): your anonymous ID and your Apple purchase receipt, to check
            whether you have Pro or a Night Pack. Apple handles payment; we never see your card.
          </li>
          <li>No ads, no tracking across other apps or websites, and no data selling.</li>
        </ul>
        <p>
          <strong>Delete my data:</strong> email{" "}
          <a href="mailto:hello@mythapps.com?subject=Zarola%20data">hello@mythapps.com</a> and we will delete your
          games, scores, players and the records kept under your anonymous ID. Deleting the app does not delete data
          stored on our servers. A Pro subscription stays on your Apple ID and can be restored.
        </p>
      </Prose>
    </Shell>
  );
}
