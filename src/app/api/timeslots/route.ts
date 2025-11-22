export type TimeslotsResponse = {
    serviceId: string;
    timeslots: string[];
  };
  
  export type Timeslot = {
    id: string;
    date: string;
    time: string;
  };

export const GET = async (request: Request) => {
    const { searchParams } = new URL(request.url);
    const serviceId = searchParams.get("serviceId");
  
        const timeslots: Timeslot[] = [
            { id: "1", date: "2025-01-12", time: "09:00" },
            { id: "2", date: "2025-01-12", time: "11:00" },
            { id: "3", date: "2025-01-12", time: "13:00" },
            { id: "4", date: "2025-01-12", time: "15:00" },
        ];
  
    
    return Response.json({
      serviceId,
      timeslots,
    });
  };

  

