export type Counts = {
  insert: number;
  update: number;
  skip: number;
  conflict: number;
  missingAssets: number;
};

export function emptyCounts(): Counts {
  return {
    insert: 0,
    update: 0,
    skip: 0,
    conflict: 0,
    missingAssets: 0,
  };
}
