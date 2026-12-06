import Image from "next/image";
import type { Workout } from "../types/workout";

type WorkoutCardProps = {
  workout: Workout;
  handleClick: (workout: Workout) => void;
};

export default function WorkoutCard({ workout, handleClick }: WorkoutCardProps) {
  return (
    <article data-testid="workout-card" className="overflow-hidden rounded-xl bg-white text-mauve-950">
      {workout.image && (
        <div className="relative aspect-video">
          <Image src={workout.image} alt="" fill sizes="(max-width: 640px) 90vw, 320px" className="object-cover" />
        </div>
      )}
      <div className="grid justify-items-start gap-3 p-4">
        <h3 className="font-serif text-2xl font-bold">{workout.name}</h3>
        <p data-testid="workout-time">Work time: {workout.workTime} seconds</p>
        <button className="button" type="button" onClick={() => handleClick(workout)}>
          Start workout
        </button>
      </div>
    </article>
  );
}
