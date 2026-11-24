const tails = new Map();

/** Runs tasks that share a key one after another; different keys run in parallel. */
export function runInQueue(key, task) {
  const result = (tails.get(key) ?? Promise.resolve()).then(task);
  const tail = result.catch(() => {});
  tails.set(key, tail);
  tail.then(() => tails.get(key) === tail && tails.delete(key));
  return result;
}
