import { useState } from 'react';

export const useCompareState = () => {
  const [highlightDifferences, setHighlightDifferences] = useState(true);
  const [showToast, setShowToast] = useState(false);

  return {
    highlightDifferences,
    setHighlightDifferences,
    showToast,
    setShowToast,
  };
};
