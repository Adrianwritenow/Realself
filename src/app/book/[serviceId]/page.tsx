import BookingForm from "@/app/components/BookingForm";
import { Timeslot } from "@/app/api/timeslots.ts/route";
import { api } from "@/lib/apiClient";

export default async function BookingPage() {

const { data } = await api<{ timeslots: Timeslot[] }>("/api/timeslots?serviceId=${service?.id}");

  return (
    <main className="p-10 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Book Appointment</h1>
        <BookingForm timeslots={data?.timeslots ?? [] as Timeslot[]} />

    </main>
  );
}
