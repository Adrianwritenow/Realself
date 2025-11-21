export type ServicesResponse = {
    services: { id: string; name: string }[];
  };
  
export const GET = async () => {
    
    return Response.json({
      services: [
        { id: "facial", name: "Facial Treatment" },
        { id: "botox", name: "Botox Consultation" },
        { id: "laser", name: "Laser Hair Removal" },
        { id: "peel", name: "Chemical Peel" },
      ],

      
    });
    
  };