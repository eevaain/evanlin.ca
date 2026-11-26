export function shuffledSongIndices(count: number, previousIndex: number) {
  const indices = Array.from({ length: count }, (_, index) => index);

  for (let index = indices.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [indices[index], indices[other]] = [indices[other], indices[index]];
  }

  // A new round should not immediately repeat the song that just played.
  if (indices.length > 1 && indices[0] === previousIndex) {
    [indices[0], indices[1]] = [indices[1], indices[0]];
  }

  return indices;
}
