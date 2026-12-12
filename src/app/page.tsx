import { BRAND_NAME, PRODUCT_NAME, SLOGAN, TAGLINE } from "@/lib/constants";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-white text-brand-deep flex flex-col items-center justify-center px-6 text-center">
      {/* Sections will be mounted here as each section component is built */}
      <p className="text-sm font-medium tracking-widest uppercase text-brand-bright">
        {BRAND_NAME} · {TAGLINE}
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {PRODUCT_NAME}
      </h1>
      <p className="mt-2 text-base text-brand-deep/75">{SLOGAN}</p>
    </main>
  );
}
