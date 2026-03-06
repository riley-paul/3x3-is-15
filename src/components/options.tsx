import React from "react";
import Option from "./option";
import { useAtom } from "jotai";
import { choiceAtom } from "@/lib/store";

const CHOICES = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const Options: React.FC = () => {
  const [chosen] = useAtom(choiceAtom);
  return (
    <section className="flex min-h-5 gap-0.5">
      {CHOICES.filter((value) => !Object.values(chosen).includes(value)).map(
        (value) => (
          <Option key={value} value={value} />
        ),
      )}
    </section>
  );
};

export default Options;
