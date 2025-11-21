export type TimeslotsResponse = {
    serviceId: string;
    timeslots: string[];
  };
  
export const GET = async (request: Request) => {
    const { searchParams } = new URL(request.url);
    const serviceId = searchParams.get("serviceId");
  
    const timeslots = [
      "2025-01-12T09:00:00Z",
      "2025-01-12T11:00:00Z",
      "2025-01-12T13:00:00Z",
      "2025-01-12T15:00:00Z",
    ];
  
    
    return Response.json({
      serviceId,
      timeslots,
    });
  };

  

