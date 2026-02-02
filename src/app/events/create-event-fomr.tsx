"use client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { createEventAction } from "../actions/create-event";
import { toast } from "sonner";
import { CreateEventData, eventSchema } from "../actions/schema";
import { useState } from "react";

export function CreateEventForm() {
  const [loading, setLoading] = useState<boolean>(false);
  const form = useForm<CreateEventData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      name: "",
      price: 1,
      totalTickets: 1
    }
  });

  const onSubmit = async (data: CreateEventData) => {
    try {
      setLoading(true);
      await createEventAction(data);
      toast.success("Event has been created");
      form.reset();
    } catch (error) {
      setLoading(false);
      toast.error("There was an error creating the event");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Event Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter event name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4 mt-4">
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter event price"
                    type="number"
                    min={0}
                    step="any"
                    {...field}
                    value={field.value ?? ""}
                    onChange={(e) =>
                      field.onChange(e.target.value === "" ? undefined : Number(e.target.value))
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="totalTickets"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total Tickets</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter total tickets"
                    {...field}
                    type="number"
                    min={0}
                    step="any"
                    {...field}
                    value={field.value ?? ""}
                    onChange={(e) =>
                      field.onChange(e.target.value === "" ? undefined : Number(e.target.value))
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" className="mt-4">
          {loading ? "Creating..." : "Create Event"}
        </Button>
      </form>
    </Form>
  );
}
