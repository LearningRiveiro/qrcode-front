import React from "react";
import Button from "../button/Button";

interface Props {
  quantity: number;
  onQuantityChanged: (value: number) => void;
}

export const QuantitySelector = ({ quantity, onQuantityChanged }: Props) => {
  const onValueChanged = (value: number) => {
    if (quantity + value < 1) return;
    onQuantityChanged(quantity + value);
  };

  return (
    <div className="flex items-center h-10 border border-gray-400 dark:border-gray-600 rounded-md overflow-hidden bg-gray-100 dark:bg-gray-800">
      <button
        onClick={() => onValueChanged(-1)}
        className="px-3 text-lg font-bold text-gray-700 dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
        aria-label="Disminuir cantidad"
      >
        −
      </button>
      <span className="px-4 text-gray-800 dark:text-gray-100">{quantity}</span>
      <button
        onClick={() => onValueChanged(+1)}
        className="px-3 text-lg font-bold text-gray-700 dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </div>
  );
};
