import BookingForm from "@/app/components/BookingForm";
import { Service } from "@/app/api/services/route";
import { Timeslot } from "@/app/api/timeslots/route";
import { api } from "@/lib/apiClient";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ serviceId: string }>;
}

export default async function BookingPage({ params }: Props) {
  const { serviceId } = await params;

  const [timeslotsResponse, servicesResponse] = await Promise.all([
    api<{ timeslots: Timeslot[] }>(`/api/timeslots?serviceId=${serviceId}`),
    api<{ services: Service[] }>("/api/services"),
  ]);

  const service = servicesResponse.data?.services.find((s) => s.id === serviceId);
  const timeslots = timeslotsResponse.data?.timeslots ?? [];

  return (
    <main className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Book Appointment</h1>
      {service ? (
        <BookingForm timeslots={timeslots} service={service} />
      ) : (
        <div className="text-center py-8 text-gray-500">
          Service not found. Please go back and select a service.
        </div>
      )}
    </main>
  );
}
