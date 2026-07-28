export const pageLimit = "40";

export const spaceFlightNewsAPI = "https://api.spaceflightnewsapi.net/v4";
// Launch Library 2 production. The `lldev` mirror this used to default to
// serves stale data (a different, smaller set of upcoming launches) and exists
// for development against a throttled copy. Both endpoints answer with a
// short-window 429 under a burst; loadData turns that into a visible message
// instead of a blank page or a failed prerender.
export const LaunchLibraryAPI =
  process?.env?.NEXT_PUBLIC_LAUNCH_API || "https://ll.thespacedevs.com/2.2.0";

export const siteURL =
  process?.env?.NEXT_PUBLIC_SITE_URL || "https://newsfromspace.vercel.app";
