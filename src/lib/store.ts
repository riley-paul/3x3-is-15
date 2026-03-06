import { type Choice, getDefaultChoice, isWinningChoice } from "./chosen";

import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const choiceAtom = atomWithStorage<Choice>(
  "choice",
  getDefaultChoice(),
  undefined,
  { getOnInit: true },
);

export const wonAtom = atom((get) => {
  const choice = get(choiceAtom);
  return isWinningChoice(choice);
});

export const resetChoiceAtom = atom(null, (get, set) => {
  const currentChoice = get(choiceAtom);
  const undo = () => {
    set(choiceAtom, currentChoice);
  };

  set(choiceAtom, getDefaultChoice());
  return undo;
});

export const setChoiceAtom = atom(
  null,
  (get, set, { key, value }: { key: keyof Choice; value: number }) => {
    const currentChoice = get(choiceAtom);
    const undo = () => {
      set(choiceAtom, currentChoice);
    };

    // remove value from other keys
    Object.entries(currentChoice).forEach(([k, v]) => {
      if (v === value) currentChoice[k as keyof Choice] = 0;
    });

    currentChoice[key] = value;
    set(choiceAtom, { ...currentChoice });
    return undo;
  },
);
