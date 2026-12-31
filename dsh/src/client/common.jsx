import { React } from './react.js';
import { CSS } from './styles.js';

export function PluginStyles() {
  return <style>{CSS}</style>;
}

export function useStoreState(store) {
  return React.useSyncExternalStore(store.subscribe, store.getState, store.getState);
}

export function useTick(active, intervalMs = 1000) {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (!active) return undefined;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(timer);
  }, [active, intervalMs]);
  return now;
}
