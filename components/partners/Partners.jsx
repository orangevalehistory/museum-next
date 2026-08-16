import Image from "next/image";
import { getPartners } from "@/lib/content";
import { Section } from "@/components/partners/Section";

export async function Partners() {
  const { founders, businessPartners, members } = await getPartners();

  return (
    <div className="w-full text-center bg-gray-900 text-white">
      <div className="hl" />
      <div className="text-3xl py-8 px-2">
        Our sponsors and partners in the community make all the difference!
      </div>

      <Section sectionTitle="FOUNDERS LEVEL">
        <div id="founders" className="w-full">
          {founders.map((founder) => (
            <div key={founder.slug} className="mx-8 text-white">
              <p className="pb-4">{founder.org}</p>
              <a href={founder.link}>
                <Image
                  style={{ backgroundColor: "white" }}
                  src={founder.logo}
                  alt={founder.org}
                  width={460}
                  height={260}
                  className="mx-auto h-auto"
                />
              </a>
            </div>
          ))}
        </div>
      </Section>

      <hr className="white mt-4" />
      <Section sectionTitle="BUSINESS PARTNERS">
        <div className="w-full flex flex-row flex-wrap justify-center">
          {businessPartners.map((partner) => (
            <div key={partner.slug} className="md:w-1/2 text-white">
              <a href={partner.link}>
                <p className="pb-4">{partner.org}</p>
                <Image
                  style={{ backgroundColor: "white" }}
                  src={partner.logo}
                  alt={partner.org}
                  width={460}
                  height={260}
                  className="mx-auto h-auto"
                />
              </a>
              <div className="my-8 lg:invisible lg:p-2" />
            </div>
          ))}
        </div>
      </Section>
      <hr className="white my-4" />
      <Section sectionTitle="BUSINESS MEMBERS">
        <div className="w-full">
          {members.map((member) => (
            <div key={member.slug} className="mx-8 text-white lg:text-xl">
              <a href={member.link}>
                <ul>
                  <li>{member.org}</li>
                  <li>{member.line1}</li>
                  <li>{member.line2}</li>
                </ul>
              </a>
              <hr className="white my-4 lg:my-8 lg:invisible lg:p-2" />
            </div>
          ))}
        </div>
      </Section>
      <br />
    </div>
  );
}
