import Link from "next/link";
import { mockServices } from "@/lib/services";

export default function HomePage() {
  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Available Services</h1>

      <ul className="space-y-4">
        {mockServices.map((s) => (
          <li key={s.id} className="p-4 border rounded bg-white">
            <div className="font-semibold">{s.name}</div>
            <Link
              href={`/book/${s.id}`}
              className="text-blue-600 hover:underline"
            >
              Book Appointment
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
