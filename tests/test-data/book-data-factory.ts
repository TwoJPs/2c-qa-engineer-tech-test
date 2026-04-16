import type { NewBookData } from '../types';

let uniqueBookSequence = 0;

export function createUniqueBookData(baseBook: NewBookData, scenarioName: string): NewBookData {
  uniqueBookSequence += 1;

  const timestamp = Date.now().toString();
  const readableScenario = scenarioName.replace(/[^a-z0-9]+/gi, ' ').trim();
  const uniqueId = `${timestamp}-${uniqueBookSequence}`;
  const isbnSuffix = `${timestamp.slice(-9)}${uniqueBookSequence}`.padStart(10, '0');

  return {
    ...baseBook,
    title: `${baseBook.title} - ${readableScenario} ${uniqueId}`,
    isbn: `978${isbnSuffix}`,
    description: `${baseBook.description} Unique test run id: ${uniqueId}.`,
  };
}
