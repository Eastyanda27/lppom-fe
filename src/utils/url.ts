/**
 * Retrieves all search parameters from the current URL.
 * 
 * This function extracts all query string parameters from the browser's current URL
 * and converts them into a key-value object where the keys are parameter names
 * and values are parameter values.
 * 
 * @returns {Record<string, string>} An object containing all search parameters as key-value pairs.
 * @example
 * // 'https://example.com?name=John&age=30'
 * const params = getAllSearchParams();
 * console.log(params); // { name: 'John', age: '30' }
 */
export const getAllSearchParams = (): Record<string, string> => {
  const params: Record<string, string> = {};
  const searchParams = new URLSearchParams(window.location.search);

  searchParams.forEach((value, key) => {
    params[key] = value;
  });

  return params;
};

/**
 * Builds a URL by preserving selected query parameters from the given URLSearchParams object.
 * 
 * @param {string} basePath                           Base path to append the query string.
 * @param {URLSearchParams} searchParams              Original search parameters (usually from the URL).
 * @param {string[]} [excludedKeys=['page', 'limit']] An array of query parameter keys to exclude from the result.
 * @returns {string}                                  
 * 
 * @example
 * const params = new URLSearchParams('page=2&sort=name&customer=abc');
 * const url = buildURLWithPreservedQuery('add', params); 
 * Output: 'add?sort=name&customer=abc'
 */
export function buildURLWithPreservedQuery(
  basePath: string,
  searchParams: URLSearchParams,
  excludedKeys: string[] = ['page', 'limit']
): string {
  const filteredParams = new URLSearchParams();

  for (const [key, value] of searchParams.entries()) {
    if (!excludedKeys.includes(key)) {
      filteredParams.append(key, value);
    }
  }

  return filteredParams.toString() 
    ? basePath + `?${filteredParams.toString()}` 
    : basePath;
}