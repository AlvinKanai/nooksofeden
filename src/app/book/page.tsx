"use client";

import Image from "next/image";
import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FaComment, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const FormSchema = z.object({
  name: z
    .string()
    .min(5, { message: "Full Name must be at least 5 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  phone: z
    .string()
    .min(10, { message: "Phone number must be at least 10 characters." }),
  nook: z.string().min(1, { message: "Please select a nook." }),
  date: z.date(),
  timeFrom: z.string(),
  timeTo: z.string(),
  message: z.string().optional(),
});

const BookingPage = () => {
  const CONTACT_EMAIL = "hello@nooksofeden.com";
  const CONTACT_PHONE = "0740763453";
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      nook: "",
      timeFrom: "10:30:00",
      timeTo: "12:30:00",
      message: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    const payload = {
      ...data,
      date: data.date ? data.date.toISOString() : new Date().toISOString(),
    };

    const t = toast.loading("Sending your booking…");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        throw new Error(json?.error || "Failed to send");
      }

      toast.success("Thanks! Your request has been emailed to Nooks of Eden.", {
        id: t,
        description: new Date().toLocaleString(),
      });
      form.reset();
    } catch (err: any) {
      toast.error("Something went wrong sending your booking.", {
        id: t,
        description: err?.message || "Please try again shortly.",
      });
    }
  };

  return (
    <section className="w-full ">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="w-full bg-[#f7f6f4] rounded-2xl p-2 sm:p-6 lg:p-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-24">
            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                Let's book your Nook
              </h2>
              <p className="text-sm sm:text-base mb-6 sm:mb-8">
                Fill out the form and we'll get back to you within 24 hours to
                discuss your booking or answer your questions
              </p>

              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row gap-6 justify-between">
                  <div className="flex-1 min-w-[220px] flex flex-col gap-2">
                    <div className="flex items-center justify-center w-12 h-12 p-4 bg-[#ecebe4] rounded-lg">
                      <FaComment className="text-green-700 text-lg" />
                    </div>
                    <h4 className="font-bold">Reach Out to Us</h4>
                    <span className="text-sm sm:text-base">
                      Drop us a message anytime
                    </span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      aria-label={`Email ${CONTACT_EMAIL}`}
                      className="block text-green-900 break-all"
                    >
                      hello@nooksofeden.com
                    </a>
                  </div>

                  <div className="flex-1 min-w-[220px] flex flex-col gap-2">
                    <div className="flex items-center justify-center w-12 h-12 p-2 bg-[#ecebe4] rounded-lg">
                      <FaPhone className="text-green-900 text-lg" />
                    </div>
                    <h4 className="font-bold">Call Us</h4>
                    <span className="text-sm sm:text-base">
                      Give us a call - We're here for you.
                    </span>
                    <a
                      href={`tel:${CONTACT_PHONE}`}
                      aria-label={`Call ${CONTACT_PHONE}`}
                      className="block text-green-900"
                    >
                      0740 763 453
                    </a>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 md:items-center justify-between w-full bg-[#ecebe4] p-6 sm:p-8 rounded-xl border-2 border-gray-400">
                  <div className="flex-1 flex flex-col gap-2">
                    <h4 className="font-bold">Business Hours</h4>
                    <div className="border-t border-gray-400 my-2" />
                    <div>MON - SAT: 8 am - 6 pm</div>
                    <div className="border-t border-gray-400 my-2" />
                    <a
                      href="https://maps.app.goo.gl/SzkLftB8keoXrGTA6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-green-900 text-white px-4 py-3 rounded-lg w-fit"
                    >
                      Map Location
                      <FaMapMarkerAlt className="text-lg" />
                    </a>
                  </div>

                  <div className="w-full sm:w-80 lg:w-56 aspect-[1/1] rounded-lg overflow-hidden">
                    <Image
                      src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg"
                      alt="Nooks lounge"
                      width={800}
                      height={800}
                      className="object-cover w-full h-full"
                      sizes="(min-width: 1024px) 224px, (min-width: 640px) 320px, 100vw"
                      priority={false}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#ecebe4] rounded-xl p-4 sm:p-6 lg:p-8">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="Your email address"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            inputMode="tel"
                            placeholder="Your phone number"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="nook"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select a Nook</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a nook" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-gray-100">
                            <SelectItem value="mwanga">
                              Mwanga (Light)
                            </SelectItem>
                            <SelectItem value="amani">Amani (Peace)</SelectItem>
                            <SelectItem value="imani">Imani (Faith)</SelectItem>
                            <SelectItem value="baraka">
                              Baraka (Blessing)
                            </SelectItem>
                            <SelectItem value="shangwe">
                              Shangwe (Joy)
                            </SelectItem>
                            <SelectItem value="tumaini">
                              Tumaini (Hope)
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date</FormLabel>
                          <Card className="w-full sm:w-fit">
                            <CardContent className="px-2 sm:px-4 py-4">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={{ before: new Date() }}
                                className="bg-transparent p-0"
                              />
                            </CardContent>
                          </Card>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:place-content-start">
                      <FormField
                        control={form.control}
                        name="timeFrom"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Start Time</FormLabel>
                            <FormControl>
                              <Input type="time" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="timeTo"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>End Time</FormLabel>
                            <FormControl>
                              <Input type="time" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Your message goes here"
                            className="resize-none min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="bg-green-900 w-full text-white py-2 cursor-pointer"
                  >
                    {form.formState.isSubmitting ? "Sending…" : "Submit"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingPage;
