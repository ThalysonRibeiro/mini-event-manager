"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TicketFormData, ticketFormSchema } from "../actions/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { buyTicket } from "../actions/buy-ticket";
import { toast } from "sonner";
import { formatCurrency } from "@/src/utils/formatCurrency";

interface BuyFormProps {
  event: {
    id: string;
    name: string;
    price: number;
    totalTickets: number;
  };
}

export function BuyForm({ event }: BuyFormProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const form = useForm<TicketFormData>({
    resolver: zodResolver(ticketFormSchema),
    defaultValues: {
      eventId: event.id,
      customerEmail: "",
      quantity: 1
    }
  });

  const quantity = useWatch({ control: form.control, name: "quantity" });
  const customerEmail = useWatch({ control: form.control, name: "customerEmail" });

  const onSubmit = async (data: TicketFormData) => {
    try {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 2000));
      const response = await buyTicket(data);
      console.log(response);
      toast.success("Tickets purchased successfully");
      form.reset();
      setOpen(false);
    } catch (error) {
      toast.error("There was an error purchasing the tickets");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Buy Tickets</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Buy Tickets for {event.name}</DialogTitle>
          <DialogDescription>
            Select the number of tickets you want to purchase for this event.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm font-medium">
            Price per ticket: {formatCurrency(event.price.toString())}
          </p>
          <p className="text-sm text-muted-foreground">Available: {event.totalTickets}</p>
        </div>

        <Form {...form}>
          <form
            className="flex items-center justify-between gap-4"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FormField
              control={form.control}
              name="customerEmail"
              render={({ field }) => (
                <FormItem className="w-5/6">
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem className="w-1/6">
                  <FormLabel>Quantity</FormLabel>
                  <FormControl>
                    <Input
                      step="any"
                      type="number"
                      min={1}
                      max={event.totalTickets}
                      {...field}
                      value={field.value ?? ""}
                      onChange={(e) => {
                        field.onChange(e.target.value === "" ? undefined : Number(e.target.value));
                      }}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="mt-6 w-30 cursor-pointer"
              disabled={loading || quantity <= 0 || customerEmail === ""}
            >
              {loading ? "Processing..." : "Buy Tickets"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
