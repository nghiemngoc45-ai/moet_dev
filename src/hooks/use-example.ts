'use client';

import { useState, useCallback } from 'react';

/**
 * Hook mẫu – thay bằng logic thực tế
 */
export function useExample(initial = 0) {
  const [value, setValue] = useState(initial);
  const increment = useCallback(() => setValue((v) => v + 1), []);
  const decrement = useCallback(() => setValue((v) => v - 1), []);
  return { value, increment, decrement };
}
