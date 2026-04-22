import { useCallback, useRef, useState } from "react";

/**
 * Envuelve una función async y previene ejecuciones concurrentes.
 *
 * La guardia usa useRef (no useState) para actualizarse de forma
 * síncrona entre clicks rápidos, antes de que React haya re-renderizado.
 *
 * Uso:
 *   const [save, saving] = useAsyncAction(async (data) => {
 *     await createNote(data);
 *   });
 *
 *   <button onClick={save} disabled={saving}>Guardar</button>
 */
export function useAsyncAction<T extends unknown[]>(
  fn: (...args: T) => Promise<void>
) {
  const [loading, setLoading] = useState(false);
  const guard = useRef(false);

  const run = useCallback(
    async (...args: T) => {
      if (guard.current) return; // bloqueo síncrono
      guard.current = true;
      setLoading(true);
      try {
        await fn(...args);
      } finally {
        guard.current = false;
        setLoading(false);
      }
    },
    [fn]
  );

  return [run, loading] as const;
}
