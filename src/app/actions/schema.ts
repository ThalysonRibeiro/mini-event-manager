import z from "zod";

export const eventSchema = z.object({
  name: z.string().min(2, "Event name must be at least 2 characters long"),
  price: z.number().min(0, "Price must be at least 0"),
  totalTickets: z.number().min(1, "There must be at least 1 ticket available")
});

export const ticketFormSchema = z.object({
  eventId: z.cuid(),
  customerEmail: z.email("Invalid email"),
  quantity: z.number().min(1, "You must buy at least 1 ticket")
});

export type CreateEventData = z.infer<typeof eventSchema>;
export type TicketFormData = z.infer<typeof ticketFormSchema>;
