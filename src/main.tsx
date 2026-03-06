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
import { useChoiceStore } from "./lib/store";
import { type Choice, isWinningChoice } from "./lib/chosen";
import { toast } from "sonner";
import React from "react";
import { sendChosen } from "./lib/email";

function App() {
  const mouseSensor = useSensor(MouseSensor);
  const touchSensor = useSensor(TouchSensor);
  const keyboardSensor = useSensor(KeyboardSensor);

  const sensors = useSensors(mouseSensor, touchSensor, keyboardSensor);

  
  
  
  
  
  
  const { setChoice, won, chosen, reset } = useChoiceStore((state) => ({
    setChoice: state.setChoice,
    won: isWinningChoice(state.chosen),
    reset: state.reset,
    chosen: state.chosen,
  }));

  const handleDragEnd = (event: DragEndEvent) => {
    if (!event.over) return;
    setChoice(event.over.id as keyof Choice, event.active.id as number);
  };

  React.useEffect(() => {
    if (won) {
      sendChosen(chosen);
      toast("You won!", {
        id: "win",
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
    </DndContext>
  );
}

export default App;
