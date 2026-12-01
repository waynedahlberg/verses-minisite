import { CookieConsent } from "@/components/home/cookie-consent";
import { Header } from "@/components/home/header";
import { Intro } from "@/components/home/intro";
import { StageSlot } from "@/components/home/stage-slot";

export default function Home() {
  return (
    <>
      <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-6 sm:px-8">
        <Header />
        <main className="grid flex-1 grid-cols-1 items-start gap-14 py-12 lg:-mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:items-center lg:gap-10 lg:py-20">
          <Intro />
          <StageSlot />
        </main>
      </div>
      <CookieConsent />
    </>
  );
}
