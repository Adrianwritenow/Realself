import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import BookingForm from "../BookingForm";

const mockTimeslots = [
  { id: "1", date: "2025-01-12", time: "09:00" },
  { id: "2", date: "2025-01-12", time: "11:00" },
  { id: "3", date: "2025-01-12", time: "13:00" },
];

const mockService = {
  id: "facial",
  name: "Facial Treatment",
  description: "A relaxing facial treatment",
  price: 100,
};

describe("BookingForm", () => {
  it("renders the form with all required fields", () => {
    render(<BookingForm timeslots={mockTimeslots} service={mockService} />);

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/timeslot/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /book appointment/i })).toBeInTheDocument();
  });

});
