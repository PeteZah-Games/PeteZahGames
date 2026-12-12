import { useEffect, useState } from "react";
import { ExternalLink, Loader2, Orbit, RefreshCw } from "lucide-react";

const website = "https://wormhole.internetbowser.com/";

type Session =
  | { state: "loading" }
  | { state: "ready"; iframeUrl: string }
  | { state: "unconfigured" | "expired" | "failed"; message: string };

export default function WormholePage() {
  const [session, setSession] = useState<Session>({ state: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let expiry: number;

    async function connect() {
      try {
        const response = await fetch("/api/wormhole/session", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: "{}",
          signal: controller.signal,
        });
        const data = await response.json();
        if (controller.signal.aborted) return;
        if (response.status === 503 && data.error === "not_configured") {
          setSession({ state: "unconfigured", message: "Wormhole isn’t set up on this site yet." });
          return;
        }
        if (!response.ok || !data.iframeUrl || !data.expiresIn) {
          setSession({
            state: "failed",
            message: response.status === 429
              ? "Too many sessions. Try again in a minute."
              : "Wormhole couldn’t start a session.",
          });
          return;
        }
        setSession({ state: "ready", iframeUrl: data.iframeUrl });
        expiry = window.setTimeout(() => {
          setSession({ state: "expired", message: "Your Wormhole session has ended." });
        }, data.expiresIn * 1000);
      } catch {
        if (!controller.signal.aborted) {
          setSession({ state: "failed", message: "Couldn’t connect to Wormhole." });
        }
      }
    }

    void connect();
    return () => {
      controller.abort();
      window.clearTimeout(expiry);
    };
  }, [attempt]);

  function restart() {
    setSession({ state: "loading" });
    setAttempt((value) => value + 1);
  }

  return (
    <section className="flex h-full flex-col text-foreground" aria-label="Wormhole proxy">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border/60 px-4 py-2.5">
        <h1 className="flex items-center gap-2 text-sm font-semibold">
          <Orbit size={17} className="text-sky-300" />
          Wormhole
          <span className="rounded bg-sky-400/15 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-sky-200">Beta</span>
        </h1>
        {session.state === "ready" && (
          <button type="button" onClick={restart} className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs hover:bg-accent">
            <RefreshCw size={13} /> New session
          </button>
        )}
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-1 text-xs text-sky-300 hover:underline"
        >
          Run a proxy? Add Wormhole to your site <ExternalLink size={12} />
        </a>
      </header>
      {session.state === "ready" ? (
        <iframe
          title="Wormhole browser"
          src={session.iframeUrl}
          sandbox={new URL(session.iframeUrl).origin === window.location.origin ? "allow-scripts allow-forms" : undefined}
          referrerPolicy="no-referrer"
          className="min-h-0 w-full flex-1 border-0"
          allowFullScreen
        />
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 overflow-auto p-5 text-center text-sm" role="status">
          {session.state === "loading" ? (
            <><Loader2 size={24} className="animate-spin text-sky-300" />Connecting to Wormhole…</>
          ) : (
            <>
              <Orbit size={32} className="text-sky-300" />
              <p>{session.message}</p>
              {session.state === "unconfigured" ? (
                <a href={website + "demo"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sky-300 hover:underline">
                  Try the Wormhole demo <ExternalLink size={14} />
                </a>
              ) : (
                <button type="button" onClick={restart} className="rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90">
                  {session.state === "expired" ? "Start a new session" : "Try again"}
                </button>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
