import Head from "next/head";
import AboutTabs from "@/component/AboutTabs";
import Gallery from "@/component/Gallery";

export default function Home() {
  return (
    <>
      <Head>
        <title>Lunacal UI Replica</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen flex items-center">
        <section className="container mx-auto px-6 md:px-12 py-10">
          <div className="flex flex-col md:flex-row items-start gap-8">

            <div className="hidden md:block md:w-1/2" />
            <div className="w-full md:w-1/2">
              <div className="ml-auto max-w-[720px]">
                <AboutTabs />
                <Gallery />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
