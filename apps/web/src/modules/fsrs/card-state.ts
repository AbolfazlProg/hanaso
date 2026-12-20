/**
 * HANASO — the serializable FSRS Card state (Phase-3 CP-2).
 *
 * The queue entries and the offline pack carry the item's ONE FSRS Card.
 * `due`/`last_review` are Date objects server-side and ISO strings on the
 * wire/IndexedDB round-trip — the local FSRS preview normalizes both.
 * Facets/dimensions/modes are card-internal stats (never independent
 * schedules), so the state stays attached to the one Review Item.
 */
export interface FsrsCardState {
  state: number;
  stability: number;
  difficulty: number;
  due: string | Date;
  last_review?: string | Date | null;
  reps: number;
  lapses: number;
  elapsed_days?: number;
  scheduled_days?: number;
}
