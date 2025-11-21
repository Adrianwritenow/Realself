"use client";

import { useState } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";
import { Timeslot } from "@/app/api/timeslots.ts/route";
import { useForm } from "react-hook-form";
import { useSelectedService } from "@/app/context/SelectedServiceContext";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const bookingSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name is too long"),
  email: z
    .string()
    .email("Invalid email address")
    .max(100, "Email is too long"),
  timeslot: z
    .string()
    .min(1, "Please select a timeslot"),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface Props {
  timeslots: Timeslot[] | undefined;
}

export default function BookingForm({ timeslots = [] }: Props) {
  const { service } = useSelectedService();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  if (!service) {
    return (
      <div className="text-center py-8 text-gray-500">
        No service selected. Please go back and select a service.
      </div>
    );
  }

  const onSubmit = async (data: BookingFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    console.log("Booking submitted:", data);
    setOpen(true);
  };

  const timeslotOptions = timeslots.map((slot) => ({
    value: slot.id,
    label: slot.time,
  }));

  return (
    <>
      <h2 className="text-2xl font-semibold mb-6">Book {service.name}</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Name"
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          label="Email"
          type="email"
          error={errors.email?.message}
          {...register("email")}
        />

        <Select
          label="Timeslot"
          options={timeslotOptions}
          placeholder="Select a timeslot"
          error={errors.timeslot?.message}
          {...register("timeslot")}
        />

        <Button type="submit" loading={isSubmitting}>
          Book Appointment
        </Button>
      </form>

      <Modal open={open} onClose={() => setOpen(false)} title="Booking Confirmed">
        <p>Your appointment for {service.name} is confirmed!</p>
      </Modal>
    </>
  );
}
