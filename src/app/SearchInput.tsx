"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { buildSearchUrl } from "@/lib/utils";

const SearchInput = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const searchValue = searchParams.get("q");
  const search = (formData: FormData) => {
    startTransition(() => {
      router.push(
        buildSearchUrl(pathname, String(formData.get("search") ?? "")),
      );
    });
  };
  return (
    <form className="w-full" action={search}>
      <label className="search-input">
        <svg
          aria-hidden="true"
          className="search-input__icon"
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M15.096 5.904a6.5 6.5 0 1 0-9.192 9.192a6.5 6.5 0 0 0 9.192-9.192M4.49 4.49a8.5 8.5 0 0 1 12.686 11.272l5.345 5.345l-1.414 1.414l-5.345-5.345A8.501 8.501 0 0 1 4.49 4.49"
          />
        </svg>
        <span className="sr-only">Search this section</span>
        <input
          className="search-input__field"
          defaultValue={searchValue ?? ""}
          disabled={isPending}
          name="search"
          placeholder="Search the cosmos…"
          type="search"
        />
      </label>
    </form>
  );
};

export default SearchInput;
