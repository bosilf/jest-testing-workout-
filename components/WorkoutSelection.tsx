import type { Workout } from "../types/workout";
import { workouts } from "../data/workouts";
import WorkoutCard from "./WorkoutCard";

export default function WorkoutSelection({ handleClick }: { handleClick: (workout: Workout) => void }) {
  return (
    <section className="grid gap-5" data-testid="workout-selection">
      <h2 className="font-serif text-3xl font-bold text-white">Choose your workout</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {workouts.map((workout) => (
          <WorkoutCard key={workout.id} workout={workout} handleClick={handleClick} />
        ))}
      </div>
    </section>
  );
}
