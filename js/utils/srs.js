// srs.js — a deliberately lightweight "spaced repetition" scheme for one
// in-session flashcard deck (not a full multi-day scheduler, since there's
// no backend and no notion of "today" beyond localStorage).
//
// Rules:
//  - Every card starts with weight 3 in the session queue.
//  - Marking "easy" removes the card from the *upcoming* queue rotation
//    for this session (it's still shown once more at the very end as a check).
//  - Marking "hard" re-inserts the card a few positions ahead so it resurfaces
//    sooner than untouched cards, and increases its weight so it keeps
//    resurfacing until it's marked easy.

/** Build an initial session queue: an array of card indices, "hard" cards weighted higher via persisted state. */
export function buildSessionQueue(cards, getPersistedState) {
  const queue = [];
  cards.forEach((card, idx) => {
    const persisted = getPersistedState(idx);
    const weight = persisted.hardCount > persisted.easyStreak ? 2 : 1;
    for (let i = 0; i < weight; i++) queue.push(idx);
  });
  return shuffle(queue);
}

export function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Given the current queue (array of card indices) and the result for the
 * card that was just shown (queue[0]), return the next queue.
 */
export function advanceQueue(queue, result) {
  const [current, ...rest] = queue;
  if (result === 'hard') {
    // Re-insert 2-4 cards ahead so it comes back soon but not immediately.
    const insertAt = Math.min(rest.length, 2 + Math.floor(Math.random() * 3));
    const next = rest.slice();
    next.splice(insertAt, 0, current);
    return next;
  }
  // "easy" — drop it from this session's active rotation.
  return rest;
}
