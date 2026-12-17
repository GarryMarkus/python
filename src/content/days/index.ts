import type { ComponentType } from "react";
import { Day01Content } from "@/content/days/day01";
import { Day02Content } from "@/content/days/day02";
import { Day03Content } from "@/content/days/day03";
import { Day04Content } from "@/content/days/day04";

export const DAY_CONTENT_MAP: Record<string, ComponentType> = {
  "day-01-terminal-git-python-basics": Day01Content,
  "day-02-numbers-arithmetic-rounding": Day02Content,
  "day-03-functions-return-defaults": Day03Content,
  "day-04-scope-docstrings-typing-pep8": Day04Content,
};
