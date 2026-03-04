import { variablesTypes } from "./exercises/01-variables-types";
import { stringOperations } from "./exercises/02-string-operations";
import { operatorsMath } from "./exercises/03-operators-math";
import { conditionals } from "./exercises/04-conditionals";
import { loops } from "./exercises/05-loops";
import { functions } from "./exercises/06-functions";
import { listComprehensions } from "./exercises/07-list-comprehensions";
import { typeHints } from "./exercises/08-type-hints";
import { combinedSkills } from "./exercises/09-combined-skills";
import { realWorld } from "./exercises/10-real-world";
import type { Exercise } from "@/types/exercise";

export const exercises: Exercise[] = [
  variablesTypes,
  stringOperations,
  operatorsMath,
  conditionals,
  loops,
  functions,
  listComprehensions,
  typeHints,
  combinedSkills,
  realWorld,
];

export function getExerciseBySlug(slug: string): Exercise | undefined {
  return exercises.find((e) => e.slug === slug);
}

export function getAdjacentExercises(slug: string) {
  const index = exercises.findIndex((e) => e.slug === slug);
  return {
    prev: index > 0 ? exercises[index - 1] : null,
    next: index < exercises.length - 1 ? exercises[index + 1] : null,
  };
}
