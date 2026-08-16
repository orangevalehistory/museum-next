import Image from "next/image";

export const metadata = {
  title: "Supporting Partners and Businesses",
};

export default function SponsorsPage() {
  return (
    <div className="flex justify-center bg-gray-900">
      <Image
        src="/images/Museum_Donor_Banner.png"
        alt="Donors"
        width={1200}
        height={675}
        className="h-auto"
      />
    </div>
  );
}
