import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { EventResponse } from "../data-access/get-list-events";

export function ListEvents({ events }: { events: EventResponse[] }) {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {events.map((event) => (
          <Card key={event.id}>
            <CardHeader>
              <CardTitle>{event.name}</CardTitle>
            </CardHeader>
            <CardContent>{event.totalTickets} Tickets</CardContent>
            <CardFooter></CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
