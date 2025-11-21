import ServiceList from "@/components/ServiceList";
import { api } from "@/lib/apiClient";

export default async function HomePage() {
  const { data } = await api<{ services: any[] }>("/api/services");

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Available Services</h1>
      <ServiceList services={data!.services} />
    </main>
  );
}

