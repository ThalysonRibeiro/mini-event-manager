"use client";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

import { EventResponse } from "../data-access/get-list-events";
import { BuyForm } from "./buy-form";
import { formatCurrency } from "@/src/utils/formatCurrency";

export function ListEvents({ events }: { events: EventResponse[] }) {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {events.map((event) => (
          <Card key={event.id}>
            <CardHeader>
              <CardTitle>{event.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Total tickets: {event.totalTickets}</p>
              <p>Price: {formatCurrency(event.price.toString())}</p>
              <p>
                Total {event.ticketsSold} sold out of {event.totalTickets}
              </p>
            </CardContent>
            <CardFooter>
              <BuyForm event={event} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
