import { APP_TEXT } from '../../constants';

export const addBookSelectors = {
  pageHeading: () => `h1:has-text("${APP_TEXT.addBookPageHeading}")`,
  errorMessage: () => 'p.text-red-800'
};
