import { create } from "zustand";
import { type Choice, defaultChoice } from "./chosen";
import { immer } from "zustand/middleware/immer";
import { persist } from "zustand/middleware";

interface State {
  chosen: Choice;
}

interface Actions {
  setChoice: (key: keyof Choice, value: number) => void;
  reset: () => () => void;
}

export const useChoiceStore = create<State & Actions>()(
  persist(
    immer((set, get) => ({
      chosen: defaultChoice,
      activeChoice: null,
      setChoice: (key, value) =>
        set((state) => {
          // remove value from other keys
          Object.entries(state.chosen).forEach(([k, v]) => {
            if (v === value) state.chosen[k as keyof Choice] = 0;
          });

          state.chosen[key] = value;
        }),
      reset: () => {
        const currentState = get().chosen;
        set((state) => {
          state.chosen = defaultChoice;
        });
        return () => {
          set((state) => {
            state.chosen = currentState;
          });
        };
      },
    })),
    { name: "choices-store" },
  ),
);
