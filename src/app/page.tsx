export default async function HomePage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/services`, {
    cache: "no-store",
  });
  const { services } = await res.json();

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Available Services</h1>

      <ul className="space-y-4">
        {services.map((s: any) => (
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
