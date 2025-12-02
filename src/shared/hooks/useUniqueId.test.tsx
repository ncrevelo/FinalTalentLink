import React from 'react';
import { describe, expect, it } from 'vitest';
import { renderHook, render, screen, waitFor } from '@testing-library/react';
import { ClientOnly, useIsClient, useUniqueId } from './index';

describe('useUniqueId', () => {
  it('combines default prefix with React id', () => {
    const { result } = renderHook(() => useUniqueId());
    expect(result.current.startsWith('id-')).toBe(true);
    expect(result.current.length).toBeGreaterThan(5);
  });

  it('accepts custom prefixes', () => {
    const { result } = renderHook(() => useUniqueId('field'));
    expect(result.current.startsWith('field-')).toBe(true);
  });
});

describe('useIsClient', () => {
  it('eventually signals client side after effect', async () => {
    const { result } = renderHook(() => useIsClient());

    await waitFor(() => {
      expect(result.current).toBe(true);
    });
  });
});

describe('ClientOnly', () => {
  it('renders fallback until client hydration', async () => {
    render(
      <ClientOnly fallback={<span>loading</span>}>
        <div>ready</div>
      </ClientOnly>
    );

    await waitFor(() => {
      expect(screen.getByText('ready')).toBeInTheDocument();
    });

    expect(screen.queryByText('loading')).not.toBeInTheDocument();
  });
});
