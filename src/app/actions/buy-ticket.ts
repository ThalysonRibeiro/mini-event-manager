"use server";
import { prisma } from "@/src/lib/prisma";
import { TicketFormData, ticketFormSchema } from "./schema";
import { revalidatePath } from "next/cache";

export async function buyTicket(
  formData: TicketFormData
): Promise<{ success: boolean; message: string }> {
  const validatedData = ticketFormSchema.parse(formData);

  if (!validatedData) {
    throw new Error("Invalid form data");
  }
  let nameEvent = "";
  await prisma.$transaction(async (tx) => {
    const eventId = validatedData.eventId;

    const [event] = await tx.$queryRaw<
      { id: string; name: string; totalTickets: number; ticketsSold: number }[]
    > /*sql*/ `
      SELECT
        e."id",
        e."name",
        e."totalTickets",
        (SELECT COUNT(*) FROM "Ticket" t WHERE t."eventId" = e."id") AS "ticketsSold"
      FROM "Event" e
      WHERE e."id" = ${eventId}
`;
    if (!event) {
      throw new Error("Event not found");
    }

    nameEvent = event.name;
    const available = Number(event.totalTickets) - Number(event.ticketsSold);

    if (available <= 0) {
      return { success: false, message: "No tickets available" };
    }
    if (validatedData.quantity > available) {
      return { success: false, message: "Not enough tickets available" };
    }

    await tx.ticket.createMany({
      data: Array.from({ length: validatedData.quantity }, () => ({
        eventId,
        customerEmail: validatedData.customerEmail
      }))
    });

    revalidatePath("/events");
  });
  return {
    success: true,
    message: `Tickets purchased successfully: ${validatedData.quantity} ticket(s) for event ID ${nameEvent}`
  };
}
