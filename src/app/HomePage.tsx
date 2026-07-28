import { spaceFlightNewsAPI, LaunchLibraryAPI } from "src/lib/variables";
import HomeArticles from "./HomeArticles";
import HomeBlogs from "./HomeBlogs";
import HomeLaunches from "./HomeLaunches";
import HomeMore from "./HomeMore";
import type { ArticlesAndBlogs, Launch } from "./articles/Articles";
import type { LaunchesData } from "./launches/Launches";
import { fetchJson } from "@/lib/api";

export async function fetchUpcomingLaunchesHomePage() {
  return fetchJson<LaunchesData>(
    LaunchLibraryAPI + `/launch/upcoming/?mode=detailed&limit=6&offset=0`,
    { label: "Homepage launches request", revalidate: 60 },
  );
}
export async function fetchLatestArticles() {
  return fetchJson<ArticlesAndBlogs>(
    spaceFlightNewsAPI + `/articles/?mode=detailed&limit=10&offset=0`,
    { label: "Homepage articles request", revalidate: 300 },
  );
}
export async function fetchLatestBlogs() {
  return fetchJson<ArticlesAndBlogs>(
    spaceFlightNewsAPI + `/blogs/?mode=detailed&limit=6&offset=0`,
    { label: "Homepage blogs request", revalidate: 300 },
  );
}

// No Suspense boundaries: each section is awaited so the finished markup is in
// the initial HTML document rather than streamed in behind a spinner.
export default async function HomePage() {
  return (
    <>
      <main className="wrap">
        <div className="frontpage">
          <HomeArticles />
          <HomeLaunches />
        </div>
      </main>

      <section className="band">
        <div className="wrap">
          <HomeBlogs />
        </div>
      </section>

      <div className="wrap">
        <HomeMore />
      </div>
    </>
  );
}

export interface BookmarkData {
  id: number;
  created_at: string;
  type: string;
  item_id: string;
  user_id: string;
}

export interface Bookmark {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: Date;
  updated_at: Date;
  featured: boolean;
  launches: Launch[];
  events: Event[];
  type: string;
  created_at: string;
}
