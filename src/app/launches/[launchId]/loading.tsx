import Spinner from "@/components/ui/Spinner";

export default function Loading() {
  return (
    <div className="fixed inset-0 flex h-screen w-screen items-center justify-center">
      <Spinner className="relative z-50" size="large" />
    </div>
  );
}
