import { useSelectedService } from "@/app/context/SelectedServiceContext";

export default async function BookingPage() {
    const { service } = useSelectedService();


  return (
    <main className="p-10 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Book Appointment</h1>
        {/* <BookingForm /> */}

    </main>
  );
}
