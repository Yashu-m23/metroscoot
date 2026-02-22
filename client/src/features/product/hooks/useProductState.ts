import { useState } from 'react';
import type { ProductDetail } from '../types';

export const useProductState = (product: ProductDetail) => {
  const [selectedRam, setSelectedRam] = useState(product.ramOptions[1]);
  const [selectedStorage, setSelectedStorage] = useState(product.storageOptions[1]);
  const [selectedProcessor, setSelectedProcessor] = useState(product.processorOptions[1]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [showToast, setShowToast] = useState(false);

  return {
    selectedRam,
    setSelectedRam,
    selectedStorage,
    setSelectedStorage,
    selectedProcessor,
    setSelectedProcessor,
    selectedColor,
    setSelectedColor,
    showToast,
    setShowToast,
  };
};

export default useProductState;
