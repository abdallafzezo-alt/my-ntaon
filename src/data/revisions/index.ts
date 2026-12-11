import { programmingRevision } from './programmingRevision';
import { databasesRevision } from './databasesRevision';
import { cropRevision } from './cropRevision';
import { animalRevision } from './animalRevision';
import { fruitRevision } from './fruitRevision';
import type { RevisionSubjectData } from './types';

export const finalRevisions: RevisionSubjectData[] = [
  programmingRevision,
  databasesRevision,
  cropRevision,
  animalRevision,
  fruitRevision,
];

export {
  programmingRevision,
  databasesRevision,
  cropRevision,
  animalRevision,
  fruitRevision,
};
export * from './types';
