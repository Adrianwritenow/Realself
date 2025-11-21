"use client";

import { Service } from "@/app/api/services/route";
import { useRouter } from "next/navigation";
import { useSelectedService } from "@/app/context/SelectedServiceContext";

export default function ServiceList({ services }: { services: any[] }) {
  const { setService } = useSelectedService();
  const router = useRouter();
  return (
    <ul className="space-y-4">
      {services.map((service: Service) => (
        <li key={service.id} className="p-4 border rounded bg-white">
          <div className="font-semibold">{service.name}</div>
          <div className="text-sm text-gray-500">{service.description}</div>
          <div className="text-sm text-gray-500">${service.price}</div>

          <button 
            onClick={(e) => {
              router.push(`/book/${service.id}`);
              console.log("service", service);
              setService(service);
            }}
            className="text-blue-600 hover:underline"
          >
            Book Appointment
          </button>
        </li>
      ))}
    </ul>
  );
}
