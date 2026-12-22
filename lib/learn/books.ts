/**
 * The path follows whole Bible books. The older theme studies ("De opstanding
 * van Jezus", "De Bergrede") are no longer offered on it; their public pages
 * stay. Daniel is a book under a name of its own. Mirrors the app's
 * `isBookStudy` (features/learn/data/learn_models.dart).
 */
export const isBookStudy = (id: string) => id.startsWith('boek-') || id === 'daniel';

/** The books that lead the choice, as in the app (`leerpadLeading`). */
export const LEADING_BOOKS = ['boek-markus', 'boek-johannes', 'boek-genesis', 'boek-psalmen'];
