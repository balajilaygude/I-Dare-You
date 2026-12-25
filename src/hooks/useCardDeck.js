import { useState } from "react";

const getHistory = (storageKey) => {
  try {
    const saved = localStorage.getItem(storageKey);

    if (!saved) {
      return [];
    }

    return JSON.parse(saved);
  } catch {
    return [];
  }
};

export const useCardDeck = (items, storageKey) => {
  const [currentItem, setCurrentItem] = useState(null);

  const getNextItem = () => {
    let history = getHistory(storageKey);

    let availableItems = items.filter(
      (item) => !history.includes(item.id)
    );

    // If every item has been shown, start a new cycle.
    if (availableItems.length === 0) {
      history = [];
      availableItems = [...items];
    }

    const randomIndex = Math.floor(
      Math.random() * availableItems.length
    );

    const selectedItem = availableItems[randomIndex];

    const newHistory = [...history, selectedItem.id];

    localStorage.setItem(
      storageKey,
      JSON.stringify(newHistory)
    );

    setCurrentItem(selectedItem);
  };

  const clearHistory = () => {
    localStorage.removeItem(storageKey);
    setCurrentItem(null);
  };

  return {
    currentItem,
    getNextItem,
    clearHistory,
  };
};
