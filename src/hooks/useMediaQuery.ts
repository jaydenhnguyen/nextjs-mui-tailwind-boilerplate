import * as React from 'react';

// Whether a CSS media query matches, kept in sync as the window changes. Takes any query, unlike useBreakpoint, which
// only knows the theme's breakpoints (e.g. '(orientation: landscape) and (max-height: 500px)' or '(hover: none)').
// The server can't know the screen, so it renders as if the query doesn't match; on the client React swaps to the real
// answer straight after hydration. Hide the server's version with CSS where it would look wrong.
export function useMediaQuery(query: string) {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );
  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
