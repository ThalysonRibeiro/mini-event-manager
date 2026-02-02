import { getListEvents } from "../data-access/get-list-events";
import { DialogEvent } from "./dialog-event";
import { ListEvents } from "./list-events";

export default async function Events() {
  const listEvents = await getListEvents();

  return (
    <div className="container mx-auto px-10 pt-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Events</h1>
        <DialogEvent />
      </div>
      <ListEvents events={listEvents} />
    </div>
  );
}
