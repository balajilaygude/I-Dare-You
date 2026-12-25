import { dares } from "../data/dares";
import { useCardDeck } from "./useCardDeck";

const STORAGE_KEY = "dare-history";

export const useDares = () => {
  const { currentItem, getNextItem, clearHistory } = useCardDeck(
    dares,
    STORAGE_KEY
  );

  return {
    currentDare: currentItem,
    getNextDare: getNextItem,
    clearHistory,
  };
};
