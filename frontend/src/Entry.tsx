import { useState, useRef, useEffect, type FormEvent } from "react";
import { Scene, Motivation } from "./Scene";
import * as server from "../js/api.js";
type Motion = { paused: boolean; toggle: () => void };
const preview = document.documentElement.dataset.preview === "true";
export function Hero({ motion }: { motion: Motion }) {
  return (
    <section className={motion.paused ? "hero still" : "hero"}>
      {<Scene home {...motion} />}
      <div className="hero-content">
        <div className="hero-badge">
          <span aria-hidden="true"></span>
          <Motivation paused={motion.paused} />
        </div>
        <h1 className="hero-title">
          <strong>Less scroll.</strong> <span>More code.</span>
        </h1>
        <p className="hero-description">
          {preview
            ? "Practice in five languages. Try a battle against a simulated opponent."
            : "Practice DSA. Race a friend. Trade hints when you get stuck."}
        </p>
        <div className="hero-actions">
          <a href="#problems" className="btn-primary">
            Start practicing →
          </a>
          <a className="btn-secondary" href="#battles">
            Try a battle
          </a>
        </div>
      </div>
    </section>
  );
}

export function Account({
  signup,
  motion,
  notice,
  done,
}: {
  signup: boolean;
  motion: Motion;
  notice: string;
  done: (registered: boolean) => void;
}) {
  const [busy, wait] = useState(false);
  const [visible, reveal] = useState(false);
  const [message, tell] = useState(notice);
  const active = useRef(true);
  useEffect(
    () => () => {
      active.current = false;
    },
    [],
  );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || preview) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const password = String(data.password);
    if (
      !password.trim() ||
      password.length < 8 ||
      password.length > 24 ||
      new TextEncoder().encode(password).length > 72
    ) {
      tell(
        "Use 8–24 characters, including a non-space character, within 72 bytes.",
      );
      event.currentTarget.querySelector<HTMLInputElement>("#password")?.focus();
      return;
    }
    wait(true);
    tell("");
    try {
      if (signup) await server.register(data);
      else await server.login(data.username, password, () => active.current);
      if (active.current) done(signup);
    } catch (e) {
      if (active.current) tell(String(e));
    } finally {
      if (active.current) wait(false);
    }
  }

  return (
    <section id="auth">
      {<Scene home={false} {...motion} />}
      <div className="auth-card">
        <div className="ticket-line">
          <img width="36" height="36" src="assets/byte.svg" alt="" />
          <span>Practice club</span>
        </div>
        <h1 id="auth-title">{signup ? "Create account" : "Welcome back."}</h1>
        <p id="intro">
          {preview
            ? "Sign-in is unavailable on this preview. Continue as a guest."
            : signup
              ? "Choose a username with letters, numbers or underscores."
              : "Log in to pick up where you left off."}
        </p>
        <button type="button" className="action google" disabled>
          <b aria-hidden="true">G</b> Sign in with Google <small>Preview</small>
        </button>
        <form onSubmit={submit} method="post" id="credentials">
          <fieldset disabled={preview || busy}>
            <label>
              Username
              <input
                name="username"
                pattern="[A-Za-z0-9_]+"
                title="Use letters, numbers or underscores"
                required
                maxLength={32}
                autoComplete="username"
                placeholder="Your username"
              />
            </label>
            {signup && (
              <label id="email-row">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={200}
                  placeholder="you@example.com"
                />
              </label>
            )}
            <label htmlFor="password">Password</label>
            <span className="password">
              <input
                id="password"
                type={visible ? "text" : "password"}
                required
                name="password"
                minLength={8}
                maxLength={24}
                placeholder="8–24 characters"
                autoComplete={signup ? "new-password" : "current-password"}
              />
              <button
                type="button"
                id="show"
                aria-controls="password"
                onClick={() => reveal(!visible)}
                aria-label={visible ? "Hide password" : "Show password"}
              >
                {visible ? "Hide" : "Show"}
              </button>
            </span>
            <button className="action primary" id="authenticate">
              {busy ? "Please wait…" : signup ? "Create account" : "Log in"}
            </button>
          </fieldset>
          <p role="status" id="auth-status">
            {message}
          </p>
        </form>
        <span id="prompt">
          {signup ? "Already have an account?" : "New to CodeKar?"}
        </span>{" "}
        <a id="switch" href={signup ? "#login" : "#signup"}>
          {signup ? "Log in" : "Create account"}
        </a>
        <div className="ticket-bottom">
          <a className="action primary" href="#guest">
            Continue as guest ↗
          </a>
        </div>
      </div>
    </section>
  );
}
