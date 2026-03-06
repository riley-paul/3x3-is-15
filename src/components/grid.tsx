import React from "react";
import Pocket from "./pocket";
import Sum from "./sum";
import { useAtom } from "jotai";
import { choiceAtom } from "@/lib/store";

const Grid: React.FC = () => {
  const [chosen] = useAtom(choiceAtom);
  return (
    <section
      id="game-grid"
      className="bg-card grid aspect-square w-52 grid-cols-[repeat(4,1fr)] gap-4 rounded-md p-2 shadow"
    >
      <Pocket id="a" />
      <Pocket id="b" />
      <Pocket id="c" />
      <Sum value={chosen.a + chosen.b + chosen.c} orientation="h" />
      <Pocket id="d" />
      <Pocket id="e" />
      <Pocket id="f" />
      <Sum value={chosen.d + chosen.e + chosen.f} orientation="h" />
      <Pocket id="g" />
      <Pocket id="h" />
      <Pocket id="i" />
      <Sum value={chosen.g + chosen.h + chosen.i} orientation="h" />
      <Sum value={chosen.a + chosen.d + chosen.g} orientation="v" />
      <Sum value={chosen.b + chosen.e + chosen.h} orientation="v" />
      <Sum value={chosen.c + chosen.f + chosen.i} orientation="v" />
      <Sum value={chosen.a + chosen.e + chosen.i} orientation="d" />
    </section>
  );
};

export default Grid;
