import { notFound } from "next/navigation";
import { exercises, getExerciseBySlug, getAdjacentExercises } from "@/data/exercises";
import { ExerciseShell } from "@/components/exercise/ExerciseShell";

interface ExercisePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return exercises.map((exercise) => ({
    slug: exercise.slug,
  }));
}

export async function generateMetadata({ params }: ExercisePageProps) {
  const { slug } = await params;
  const exercise = getExerciseBySlug(slug);
  if (!exercise) return { title: "Exercise Not Found" };

  return {
    title: `${exercise.title} - PyChallenge`,
    description: exercise.description.slice(0, 160),
  };
}

export default async function ExercisePage({ params }: ExercisePageProps) {
  const { slug } = await params;
  const exercise = getExerciseBySlug(slug);
  if (!exercise) notFound();

  const { prev, next } = getAdjacentExercises(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 lg:py-8">
      <ExerciseShell
        exercise={exercise}
        prevExercise={prev}
        nextExercise={next}
        totalExercises={exercises.length}
      />
    </div>
  );
}
