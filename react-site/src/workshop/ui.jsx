import React, { useCallback, useRef, useState } from "react";

export function TopBar({ user, onLogout, children }) {
  return (
    <header className="wp-bar">
      <a href="/"><img src="/logo.png" alt="Creative Craft Media" /></a>
      <div className="wp-bar-right">
        {children}
        {user && <span className="wp-user">{user}</span>}
        {onLogout && <button className="btn btn-ghost btn-sm" onClick={onLogout}>Log out</button>}
      </div>
    </header>
  );
}

export function Msg({ type = "err", children }) {
  return children ? <div className={`msg msg-${type}`}>{children}</div> : null;
}

export function useToast() {
  const [text, setText] = useState("");
  const [on, setOn] = useState(false);
  const t = useRef();
  const toast = useCallback((s) => {
    setText(s); setOn(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setOn(false), 2600);
  }, []);
  const node = <div className={`toast${on ? " show" : ""}`}>{text}</div>;
  return [toast, node];
}

export const Spinner = () => <div className="spinner" />;
