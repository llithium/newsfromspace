export type Loaded<T> =
  { data: T; error: null } | { data: null; error: string };

// Wraps a server-side fetch so a failing upstream becomes a value the page can
// render, rather than an exception that blanks the route. Pages await this
// during SSR, so both the content and the failure message are in the HTML.
export async function loadData<T>(
  fetcher: () => Promise<T>,
): Promise<Loaded<T>> {
  try {
    return { data: await fetcher(), error: null };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      error: "The data feed did not respond. Try again shortly.",
    };
  }
}
