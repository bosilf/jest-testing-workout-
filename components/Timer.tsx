"use client";

import { useEffect, useState } from "react";

export default function Timer({ startTime }: { startTime: number }) {
  const [seconds, setSeconds] = useState(startTime);
  const [started, setStarted] = useState(false);
  const done = seconds === 0;

  useEffect(() => {
    if (!started || done) return;

    const timer = setInterval(() => {
      setSeconds((time) => Math.max(0, time - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [started, done]);

  function reset() {
    setSeconds(startTime);
    setStarted(false);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="grid size-32 place-items-center rounded-full border-4 border-mauve-200 bg-white text-5xl tabular-nums">
        {seconds}
      </p>
      {done ? (
        <>
          <p role="status">You did it!</p>
          <button className="button" type="button" onClick={reset}>Reset</button>
        </>
      ) : (
        <button className="button" type="button" disabled={started} onClick={() => setStarted(true)}>
          {started ? "Lets go!" : "Start"}
        </button>
      )}
    </div>
  );
}
