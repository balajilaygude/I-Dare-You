import { funMode } from "../data/funMode";
import { useCardDeck } from "./useCardDeck";

const STORAGE_KEY = "fun-history";

export const useFunMode = () => {
  const { currentItem, getNextItem, clearHistory } = useCardDeck(
    funMode,
    STORAGE_KEY
  );

  return {
    currentFun: currentItem,
    getNextFun: getNextItem,
    clearHistory,
  };
};
