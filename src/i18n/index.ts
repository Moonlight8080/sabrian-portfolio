import { en } from "./en";
import { id } from "./id";
import type { Language, PortfolioDictionary } from "./types";

export const dictionaries: Record<Language, PortfolioDictionary> = {
  en,
  id,
};

export type { Language, PortfolioDictionary } from "./types";
