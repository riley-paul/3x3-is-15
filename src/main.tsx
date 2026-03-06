import Grid from "./components/grid";
import Options from "./components/options";
import {
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import Footer from "./components/footer";
import { type Choice } from "./lib/chosen";
import { toast } from "sonner";
import React from "react";
import { sendChosen } from "./lib/email";
import { useAtom } from "jotai";
import {
  choiceAtom,
  resetChoiceAtom,
  setChoiceAtom,
  wonAtom,
} from "./lib/store";
import { Toaster } from "./components/ui/sonner";

function App() {
  const mouseSensor = useSensor(MouseSensor);
  const touchSensor = useSensor(TouchSensor);
  const keyboardSensor = useSensor(KeyboardSensor);

  const sensors = useSensors(mouseSensor, touchSensor, keyboardSensor);

  const [chosen] = useAtom(choiceAtom);
  const [won] = useAtom(wonAtom);
  const [, setChoice] = useAtom(setChoiceAtom);
  const [, reset] = useAtom(resetChoiceAtom);

  const handleDragEnd = (event: DragEndEvent) => {
    if (!event.over) return;
    const choice = {
      key: event.over.id as keyof Choice,
      value: event.active.id as number,
    };
    setChoice(choice);
  };

  React.useEffect(() => {
    if (won) {
      sendChosen(chosen);
      toast("You won!", {
        id: "win",
        duration: Infinity,
        action: {
          label: "Play again",
          onClick: () => {
            reset();
            toast.dismiss("win");
          },
        },
      });
    }
  }, [reset, won]);

  return (
    <DndContext onDragEnd={handleDragEnd} sensors={sensors}>
      <main className="mx-auto flex h-full max-w-min flex-col items-center gap-4 py-4">
        <h1 className="text-primary text-4xl font-bold">3 x 3 = 15</h1>
        <Grid />
        <Options />
        <Footer />
      </main>
      <Toaster />
    </DndContext>
  );
}

export default App;
