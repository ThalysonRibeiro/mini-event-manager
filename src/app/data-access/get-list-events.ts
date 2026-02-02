"use server";

import { prisma } from "@/src/lib/prisma";

export type EventResponse = {
  id: string;
  name: string;
  price: number;
  totalTickets: number;
  ticketsSold: number;
  ticketsAvailable: number;
  createdAt: Date;
  updatedAt: Date;
};

export async function getListEvents(): Promise<EventResponse[]> {
  const list = await prisma.$queryRaw<EventResponse[]>`
    SELECT
      e."id",
      e."name",
      e."price",
      e."totalTickets",
      CAST(COUNT(t."id") AS INTEGER) AS "ticketsSold",
      e."totalTickets" - CAST(COUNT(t."id") AS INTEGER) AS "ticketsAvailable",
      e."createdAt",
      e."updatedAt"
    FROM "Event" e
    LEFT JOIN "Ticket" t ON e."id" = t."eventId"
    GROUP BY e."id", e."name", e."price", e."totalTickets", e."createdAt", e."updatedAt"
  `;

  return list;
}
