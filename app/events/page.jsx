import { Calendar } from "@/components/Calendar";

export const metadata = {
  title: "Events",
};

export default function EventsPage() {
  return (
    <div className="relative my-1 border-0 bg-gray-900 p-4">
      <div
        id="events-page"
        className="container h-screen mx-auto flex flex-col justify-start items-center"
      >
        <Calendar />
      </div>
    </div>
  );
}
