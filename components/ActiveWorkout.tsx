"use client";

import Image from "next/image";
import type { Workout } from "../types/workout";
import Timer from "./Timer";

type ActiveWorkoutProps = {
  workout: Workout;
  goBack: () => void;
};

export default function ActiveWorkout({ workout, goBack }: ActiveWorkoutProps) {
  return (
    <section className="mx-auto flex w-full max-w-sm flex-col items-center gap-5 rounded-xl bg-white p-5 text-mauve-950">
      {workout.image && (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
          <Image src={workout.image} loading="eager" alt="" fill sizes="(max-width: 640px) 90vw, 384px" className="object-cover" />
        </div>
      )}
      <h2 className="text-center font-serif text-3xl font-bold">{workout.name}</h2>
      <Timer key={workout.id} startTime={workout.workTime} />
      <button className="button" type="button" onClick={goBack}>Go back</button>
    </section>
  );
}
