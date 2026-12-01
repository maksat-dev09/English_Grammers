import { GrammarInventory } from '../types';

// @ts-expect-error - JSON import with assert
import grammarInventoryJson from '../../../grammar-inventory.json' assert { type: 'json' };

export const grammarInventory: GrammarInventory = grammarInventoryJson;

export const tenseCategories = [
  {
    id: 'present',
    title: 'Present Tenses',
    description: 'Настоящее время',
    tenses: ['present-simple', 'present-continuous', 'present-perfect', 'present-perfect-continuous'],
  },
  {
    id: 'past',
    title: 'Past Tenses',
    description: 'Прошедшее время',
    tenses: ['past-simple', 'past-continuous', 'past-perfect', 'past-perfect-continuous'],
  },
  {
    id: 'future',
    title: 'Future Tenses',
    description: 'Будущее время',
    tenses: ['future-simple', 'future-continuous', 'future-perfect', 'future-perfect-continuous'],
  },
];
