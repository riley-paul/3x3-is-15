import { cn } from "@/lib/utils";
import React from "react";
import { Button, buttonVariants } from "./ui/button";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { type Choice } from "@/lib/chosen";
import { CSS } from "@dnd-kit/utilities";
import { useAtom } from "jotai";
import { choiceAtom, setChoiceAtom } from "@/lib/store";

interface Props {
  id: keyof Choice;
}

const Pocket: React.FC<Props> = (props) => {
  const { id } = props;

  const [, setChoice] = useAtom(setChoiceAtom);
  const [choice] = useAtom(choiceAtom);

  const value = choice[id];

  const { setNodeRef: dropRef, isOver } = useDroppable({ id });
  const {
    setNodeRef: dragRef,
    attributes,
    listeners,
    transform,
  } = useDraggable({ id: value });
  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={dropRef}
      className={cn(
        buttonVariants({ variant: "outline" }),
        "h-10 w-10 rounded-full text-xl",
        isOver && "border-primary",
      )}
    >
      {value > 0 && (
        <Button
          ref={dragRef}
          style={style}
          {...attributes}
          {...listeners}
          onDoubleClick={() => setChoice({ key: id, value: 0 })}
          className={cn(
            "h-10 w-10 rounded-full text-xl",
            isOver && "bg-secondary",
          )}
        >
          {value > 0 ? value : null}
        </Button>
      )}
    </div>
  );
};

export default Pocket;
