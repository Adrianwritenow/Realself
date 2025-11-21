export type ServicesResponse = {
    services: Service[];
  };

  export type Service = {
    id: string;
    name: string;
    description: string;
    price: number;
  };

export const GET = async () => {
    
    return Response.json({
      services: [
        { id: "facial", name: "Facial Treatment", description: "A facial treatment is a skincare procedure that involves cleansing, exfoliating, and massaging the skin to improve its appearance and texture.", price: 100 },
        { id: "botox", name: "Botox Consultation", description: "A botox consultation is a consultation with a doctor to discuss the use of botox to improve the appearance of the skin.", price: 200 },
        { id: "laser", name: "Laser Hair Removal", description: "A laser hair removal is a procedure that uses a laser to remove hair from the skin.", price: 300 },
        { id: "peel", name: "Chemical Peel", description: "A chemical peel is a procedure that uses a chemical to remove the top layer of the skin.", price: 400 },
      ],

      
    });
    
  };