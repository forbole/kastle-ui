/** Sort ids used by UtxoSortSheet (DEFAULT_UTXO_SORT_OPTIONS). */
export type UtxoSortId = "newest" | "oldest" | "smallest" | "largest";

export const DEFAULT_UTXO_SORT: UtxoSortId = "newest";

export interface UtxoSortable {
  /** Sortable date: higher = newer. The display string stays in `date`. */
  dateValue: number;
  /** Sortable amount in KAS. The display string stays in `amount`. */
  amountValue: number;
}

/** Non-finite values (NaN, Infinity) count as 0 so a bad row cannot break the order. */
const safe = (n: number) => (Number.isFinite(n) ? n : 0);

/**
 * Display order for one list (or one address group). Returns a new array;
 * the input is not changed. An unknown id at runtime falls back to newest.
 * Ties keep their input order. Pure display logic: the data layer can still
 * replace it.
 */
export function sortUtxos<T extends UtxoSortable>(
  coins: T[],
  sort: UtxoSortId = DEFAULT_UTXO_SORT,
): T[] {
  return [...coins].sort((a, b) => {
    switch (sort) {
      case "oldest":
        return safe(a.dateValue) - safe(b.dateValue);
      case "smallest":
        return safe(a.amountValue) - safe(b.amountValue);
      case "largest":
        return safe(b.amountValue) - safe(a.amountValue);
      default:
        return safe(b.dateValue) - safe(a.dateValue);
    }
  });
}
