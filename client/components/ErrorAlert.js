'use client';

import { useEffect, useState } from 'react';

export default function ErrorAlert({ message }) {
  const [dismissed, setDismissed] = useState(false);

  // Show the alert again whenever a new error arrives.
  useEffect(() => setDismissed(false), [message]);

  if (!message || dismissed) return null;
  return (
    <div className="alert" role="alert">
      <span>{message}</span>
      <button type="button" className="link" onClick={() => setDismissed(true)} aria-label="Dismiss error">
        ✕
      </button>
    </div>
  );
}
