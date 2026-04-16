import { APP_TEXT, EMPTY_STATE_TEXT } from '../../constants';

export const homeSelectors = {
  pageHeading: () => `h1:has-text("${APP_TEXT.homePageHeading}")`,
  bookCards: () => 'a[href^="/book/"]',
  emptyLibraryMessage: () => `h3:has-text("${EMPTY_STATE_TEXT.title}")`,
  emptyLibraryDescription: () => `p:has-text("${EMPTY_STATE_TEXT.description}")`,
  errorMessage: () => 'div.text-red-600:has-text("Error")',
  errorDescription: () => 'p.text-gray-600'
};
