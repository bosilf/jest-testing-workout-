"use client";

import { useState } from "react";
import Header from "@/components/Header";
import WorkoutSelection from "@/components/WorkoutSelection";
import ActiveWorkout from "@/components/ActiveWorkout";
import type { Workout } from "@/types/workout";

export default function Home() {
  const [workout, setWorkout] = useState<Workout | null>(null);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 pb-8">
      <Header />
      {workout ? (
        <ActiveWorkout workout={workout} goBack={() => setWorkout(null)} />
      ) : (
        <WorkoutSelection handleClick={setWorkout} />
      )}
    </main>
  );
}
