import { ServicesResponse } from "@/app/api/services/route";
import { TimeslotsResponse } from "@/app/api/timeslots.ts/route";
import { api } from "@/lib/apiClient";

export default async function BookingPage({ params }: { params: { serviceId: string } }) {
  const { data: serviceData, error: serviceError } = await api<ServicesResponse>(
    "/api/services"
  );

 
 


  const {
    data: timeslotData,
    error: timeslotError,
  } = await api<TimeslotsResponse>(
    `/api/timeslots?serviceId=${params.serviceId}`
  );

  if (timeslotError) return <div>Error: {timeslotError}</div>;

  return (
    <main className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Book XXXX Service</h1>
     
    </main>
  );
}
