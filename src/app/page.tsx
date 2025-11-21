import { ServicesResponse } from "@/api/services/route";
import { api } from "@/lib/apiClient";

export default async function HomePage() {
  const { data, error } = await api<ServicesResponse>("/api/services");


  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Available Services</h1>

      <ul className="space-y-4">
        {data!.services.map((s: any) => (
          <li key={s.id} className="p-4 border rounded bg-white">
            <div className="font-semibold">{s.name}</div>
            <a
              href={`/book/${s.id}`}
              className="text-blue-600 hover:underline"
            >
              Book Appointment
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
