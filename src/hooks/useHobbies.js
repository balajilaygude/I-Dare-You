import { hobbies } from "../data/hobbies";
import { useCardDeck } from "./useCardDeck";

const STORAGE_KEY = "hobby-history";

export const useHobbies = () => {
  const { currentItem, getNextItem, clearHistory } = useCardDeck(
    hobbies,
    STORAGE_KEY
  );

  return {
    currentHobby: currentItem,
    getNextHobby: getNextItem,
    clearHistory,
  };
};
