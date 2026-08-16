import Image from "next/image";

function Hours() {
  return (
    <>
      <div>Public is welcome!</div>
      <div>Hours Open</div>
      <div>Tues: noon-4pm </div>
      <div>Thurs: noon-4pm </div>
      <div>Sat: noon-4pm</div>
      <div>FREE ADMISSION</div>
    </>
  );
}

function Location() {
  return (
    <>
      <div className="lg:hidden text-center">Location </div>
      <div>6920 Hazel Ave</div>
      <div>Orangevale, CA</div>
      <div className="text-base xl:text-xl lg:mt-3 underline text-center">
        map
      </div>
      <div className="text-xl xl:text-2xl lg:mt-3 text-center">
        (916) 800-4711
      </div>
    </>
  );
}

const mapUrl =
  "https://www.google.com/search?q=6920+Hazel+Ave.+Orangevale%2C+CA&oq=6920+Hazel+Ave.+Orangevale%2C+CA&aqs=chrome..69i57.14216j0j7&sourceid=chrome&ie=UTF-8#ip=1";

export function Hero() {
  return (
    <div className="block">
      <hr className="border-1" />
      <div
        id="mobile"
        className="bg-gray-900 text-white text-center lg:hidden p-4 md:text-lg"
      >
        <div className="pb-4">
          <Hours />
        </div>
        <hr className="pt-4" />
        <a href={mapUrl}>
          <Location />
        </a>
      </div>
      <div className="pt-1 bg-white">
        <div
          className="bg-gray-900 text-white"
          style={{ display: "flex", alignItems: "center" }}
        >
          <div className="hidden lg:flex justify-center items-center flex-1 lg:text-lg xl:text-3xl">
            <div>
              <Hours />
            </div>
          </div>
          <Image
            className="h-auto"
            src="/images/Museum_Frnt_Sign.jpg"
            alt="grand opening"
            width={1200}
            height={800}
            style={{ width: "50%", height: "auto" }}
            priority
          />
          <div className="hidden lg:flex justify-center items-center flex-1 lg:text-lg xl:text-3xl">
            <a href={mapUrl}>
              <Location />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
