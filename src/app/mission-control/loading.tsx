import Spinner from "@/components/ui/Spinner";

export default function Loading() {
  return (
    <main className="wrap">
      <Spinner className="my-40 w-full" label="Establishing telemetry…" />
    </main>
  );
}
