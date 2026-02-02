"use server";
import { prisma } from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";
import { CreateEventData, eventSchema } from "./schema";

export async function createEventAction(formData: CreateEventData): Promise<{ message: string }> {
  const validatedData = eventSchema.parse(formData);

  if (!validatedData) {
    throw new Error("Invalid form data");
  }

  await prisma.event.create({
    data: {
      name: validatedData.name,
      price: validatedData.price,
      totalTickets: validatedData.totalTickets
    }
  });

  revalidatePath("/events");
  return {
    message: "Event created successfully"
  };
}
