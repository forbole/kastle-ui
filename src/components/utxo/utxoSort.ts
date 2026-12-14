/** Sort ids used by UtxoSortSheet (DEFAULT_UTXO_SORT_OPTIONS). */
export type UtxoSortId = "newest" | "oldest" | "smallest" | "largest";

export const DEFAULT_UTXO_SORT: UtxoSortId = "newest";

export interface UtxoSortable {
  /** Sortable date: higher = newer. The display string stays in `date`. */
  dateValue: number;
  /** Sortable amount in KAS. The display string stays in `amount`. */
  amountValue: number;
}

/**
 * Display order for one list (or one address group). Returns a new array;
 * the input is not changed. Unknown ids fall back to newest. Ties keep their
 * input order. Pure display logic: the data layer can still replace it.
 */
export function sortUtxos<T extends UtxoSortable>(
  coins: T[],
  sort: string = DEFAULT_UTXO_SORT,
): T[] {
  return [...coins].sort((a, b) => {
    switch (sort) {
      case "oldest":
        return a.dateValue - b.dateValue;
      case "smallest":
        return a.amountValue - b.amountValue;
      case "largest":
        return b.amountValue - a.amountValue;
      default:
        return b.dateValue - a.dateValue;
    }
  });
}
