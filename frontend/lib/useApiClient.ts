'use client';

import { useMemo } from 'react';
import { useT } from './i18n';
import { createApiClient } from './apiClient';

/**
 * Returns a fully-configured API client with Accept-Language
 * automatically set to the currently selected locale.
 * Re-memoized whenever the locale changes.
 */
export function useApiClient() {
  const { locale } = useT();
  return useMemo(() => createApiClient(locale), [locale]);
}
