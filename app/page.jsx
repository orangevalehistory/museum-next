import { Hero } from "@/components/Hero";
import { SlickCarousel } from "@/components/SlickCarousel";
import { getCarouselItems } from "@/lib/content";

export default async function Home() {
  const carouselItems = await getCarouselItems();

  return (
    <div id="home-page">
      <Hero />
      <SlickCarousel items={carouselItems} />
      <div className="block md:flex text-white bg-gray-900 relative justify-center items-center">
        <div className="md:w-1/2">
          <div style={{ margin: "8% 18% 0 18%" }}>
            <div className="items-center flex">
              <h1 className="text-4xl mt-6">
                About the <br />
                Orangevale History Museum
              </h1>
            </div>

            <p className="text-left text-lg font-bold py-8 px-2">
              The new Orangevale History Museum fulfills part of the purpose of
              the Orangevale History Project (OHP) which is to preserve,
              chronicle and promote the history of Orangevale, California, and
              educate the community thereof. Thanks to the Orangevale Recreation
              & Park District, OHP can now house and share the unique history of
              this community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
