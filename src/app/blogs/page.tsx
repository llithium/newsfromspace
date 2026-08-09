import { Metadata } from "next";
import BlogsSearchResults from "./BlogsSearchResults";
import Blogs from "./Blogs";
import { normalizePage, normalizeSearch } from "@/lib/utils";

export async function generateMetadata(props: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}): Promise<Metadata> {
  const searchParams = await props.searchParams;
  return {
    title:
      (normalizeSearch(searchParams.q) &&
        `${normalizeSearch(searchParams.q)} search`) ||
      "Blogs",
    description:
      "Field notes and daily updates from space agencies and missions.",
    alternates: { canonical: "/blogs" },
  };
}

export default async function Page(props: {
  searchParams: Promise<{ page: string; q: string }>;
}) {
  const searchParams = await props.searchParams;
  const page = normalizePage(searchParams.page);
  const q = normalizeSearch(searchParams.q);

  if (q) {
    return (
      <main className="wrap">
        <LogbookIntro />
        <BlogsSearchResults page={page} search={q} />
      </main>
    );
  }
  return (
    <main className="wrap">
      <LogbookIntro />
      <Blogs page={page} />
    </main>
  );
}

function LogbookIntro() {
  return (
    <div className="page-intro page-intro-centered page-intro-borderless">
      <div className="kicker content-centered">
        <span className="bar bar-short"></span>Field Notes From Orbit
        <span className="bar bar-short"></span>
      </div>
      <h1 className="logbook-title">The Logbook</h1>
      <p className="sub intro-copy-centered">
        The daily diary of life aboard the station and the people working it —
        kept day by day, newest entry on top.
      </p>
    </div>
  );
}
