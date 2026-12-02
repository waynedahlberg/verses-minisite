import { AffiliationNote } from "@/components/home/affiliation-note";
import { Header } from "@/components/home/header";
import { Intro } from "@/components/home/intro";
import { Stage } from "@/components/home/stage";

export default function Home() {
  return (
    <>
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 sm:px-8">
        <Header />
        <main className="flex flex-1 flex-col">
          <div className="reveal-landing flex flex-1 flex-col">
            <div className="grid flex-1 grid-cols-1 items-start gap-14 py-12 lg:-mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:items-center lg:gap-10 lg:py-20">
              <Intro />
              <div>
                <Stage />
              </div>
            </div>
          </div>
          <div className="mx-auto mb-10 w-full max-w-md lg:mb-16">
            <AffiliationNote />
          </div>
        </main>
      </div>
    </>
  );
}
