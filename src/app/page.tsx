import ServiceList from "@/components/ServiceList";
import { api } from "@/lib/apiClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { data, error } = await api<{ services: any[] }>("/api/services");

  if (error || !data) {
    return (
      <main className="p-10 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Available Services</h1>
        <p className="text-red-500">Failed to load services. Please try again later.</p>
      </main>
    );
  }

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Available Services</h1>
      <ServiceList services={data.services} />
    </main>
  );
}

