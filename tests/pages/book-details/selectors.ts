export const bookDetailSelectors = {
  titleHeading: () => 'h1',
  authorLine: () => '.flex.items-start.justify-between p.text-xl.text-gray-600',
  genreValue: () => 'h3:has-text("Genre") + p',
  publishedYearValue: () => 'h3:has-text("Published Year") + p',
  pagesValue: () => 'h3:has-text("Pages") + p',
  isbnValue: () => 'h3:has-text("ISBN") + p',
  headerRating: () => '.flex.items-center.text-yellow-500.ml-4 span.font-bold',
  ratingStars: () => 'h3:has-text("Rating") ~ div .flex.text-yellow-400 span',
  ratingText: () => 'h3:has-text("Rating") ~ div span.ml-2.text-gray-600',
  addAnotherBookButton: () => 'a:has-text("Add Another Book")'
};
