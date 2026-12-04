import { Header } from "@/components/Header";
import { SectionSkeleton } from "@/components/SectionSkeleton";

export default function TermsLoading() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-5xl bg-background md:border-x md:border-border">
      <Header />
      <div className="space-y-6 px-4 py-12 sm:px-6 lg:px-12">
        <h1 className="text-2xl font-semibold">Terms of Service</h1>
        <SectionSkeleton
          label="Loading terms of service"
          bordered={false}
          rowClassName="h-5"
        />
      </div>
    </main>
  );
}
