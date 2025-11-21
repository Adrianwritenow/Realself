"use client";

import { createContext, useContext, useState } from "react";

import { Service } from "@/app/api/services/route";

type ServiceContextType = {
  service: Service | null;
  setService: (service: Service | null) => void;
};

const defaultContext: ServiceContextType = {
    service: null,
    setService: () => {}, // empty function
  };

  
const SelectedServiceContext = createContext<ServiceContextType>(defaultContext);


export function SelectedServiceProvider({ children }: { children: React.ReactNode }) {
  const [service, setService] = useState<Service | null>(null);
  console.log("SelectedServiceProvider", service);
  return (
    <SelectedServiceContext.Provider value={{ service, setService }}>
      {children}
    </SelectedServiceContext.Provider>
  );
}

export function useSelectedService() {
  return  useContext(SelectedServiceContext);

}
