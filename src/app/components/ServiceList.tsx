"use client";

import { Service } from "@/app/api/services/route";
import Link from "next/link";
import { useSelectedService } from "@/app/context/SelectedServiceContext";

export default function ServiceList({ services }: { services: Service[] }) {
  const { setService } = useSelectedService();

  return (
    <ul className="space-y-4">
      {services.map((service) => (
        <li key={service.id} className="p-4 border rounded bg-white">
          <div className="font-semibold">{service.name}</div>
          <div className="text-sm text-gray-500">{service.description}</div>
          <div className="text-sm text-gray-500">${service.price}</div>

          <Link
            href={`/book/${service.id}`}
            onClick={() => setService(service)}
            className="text-blue-600 hover:underline"
          >
            Book Appointment
          </Link>
        </li>
      ))}
    </ul>
  );
}
