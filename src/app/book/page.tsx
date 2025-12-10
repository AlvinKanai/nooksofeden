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
import {
  PiMapTrifoldFill,
  PiPhoneDuotone,
  PiChatDotsDuotone,
} from "react-icons/pi";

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

function pad2(n: number) {
  return n < 10 ? `0${n}` : String(n);
}

function toDateYmd(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function to24hHHmm(t: string) {
  if (!t) return "";
  const [h = "00", m = "00"] = t.split(":");
  return `${pad2(Number(h) || 0)}:${pad2(Number(m) || 0)}`;
}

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
      timeFrom: "09:00:00",
      timeTo: "18:00:00",
      message: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    const dateObj = data.date ?? new Date();
    const dateYmd = toDateYmd(dateObj);
    const timeFrom24 = to24hHHmm(data.timeFrom);
    const timeTo24 = to24hHHmm(data.timeTo);

    const receiptPreview =
      `Booking Request\n` +
      `Name: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `Phone: ${data.phone}\n` +
      `Nook: ${data.nook}\n` +
      `Date: ${dateYmd}\n` +
      `Time: ${timeFrom24}–${timeTo24}\n` +
      (data.message ? `Message: ${data.message}\n` : "");

    const payload = {
      ...data,
      date: dateObj.toISOString(),
      dateYmd,
      timeFrom24,
      timeTo24,
      sendReceipt: true,
      receiptEmail: data.email,
      receiptPreview,
    };

    const t = toast.loading("Sending your booking…");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok || !json?.ok) {
        throw new Error(json?.error || "Failed to send");
      }

      toast.success("Thanks! Your request has been emailed to Nooks of Eden.", {
        id: t,
        description: ``,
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
      <div className="flex flex-col justify-center items-center gap-8 md:mx-10 lg:mx-36 mx-4">
        <div className="bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] rounded-4xl p-4 py-10 md:p-7 lg:p-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-24">
            <div className="flex flex-col">
              <h1 className="text-2xl sm:text-3xl mb-3 font-serif">
                Book Your Serene Sanctuary in Nairobi
              </h1>
              <p className="text-md mb-6 sm:mb-8">
                Fill out the form and we'll get back to you within 24 hours to
                discuss your booking or answer your questions
              </p>

              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row gap-6 justify-between">
                  <div className="flex-1 min-w-[220px] flex flex-col gap-2">
                    <div className="flex items-center justify-center w-16 h-16 p-4 bg-[#ecebe4] rounded-lg">
                      <PiChatDotsDuotone className="text-green-700 text-3xl" />
                    </div>
                    <h4 className="font-bold text-lg">Reach Out to Us</h4>
                    <span className="text-md">Drop us a message anytime</span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      aria-label={`Email ${CONTACT_EMAIL}`}
                      className="block text-green-900 break-all"
                    >
                      hello@nooksofeden.com
                    </a>
                  </div>

                  <div className="flex-1 min-w-[220px] flex flex-col gap-2">
                    <div className="flex items-center justify-center w-16 h-16 p-2 bg-[#ecebe4] rounded-lg">
                      <PiPhoneDuotone className="text-green-900 text-3xl" />
                    </div>
                    <h4 className="font-bold text-lg">Call Us</h4>
                    <span className="text-md">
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

                <div className="bg-white rounded-3xl border-2 border-gray-300 p-1 lg:p-2">
                  <div className="flex flex-col lg:flex-row gap-6 md:items-center justify-between w-full bg-[#ecebe4] p-4 sm:p-6 rounded-2xl ">
                    <div className="flex-1 flex flex-col gap-2">
                      <h4 className="font-bold text-lg">Business Hours</h4>
                      <div className="border-t border-[#e0dfd8] my-2" />
                      <div>
                        <p className="text-md">Monday - Saturday</p>
                        <p className="text-lg font-bold sm:text-base">
                          9:00 AM - 6:00 PM
                        </p>
                      </div>
                      <div className="p-2 w-full flex justify-between items-center">
                        <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                        <div className="flex gap-2">
                          <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                          <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                        </div>
                      </div>
                      <a
                        href="https://maps.app.goo.gl/SzkLftB8keoXrGTA6"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-green-900 text-white px-4 py-3 rounded-lg w-fit"
                      >
                        Map Location
                        <PiMapTrifoldFill className="text-2xl" />
                      </a>
                    </div>

                    <div className="w-full sm:w-80 lg:w-56 aspect-[1/1] rounded-lg overflow-hidden">
                      <Image
                        src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428941/DSC06711_gkp5ot.jpg"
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
                          <Input
                            placeholder="Your full name"
                            className="bg-white ring-0 border-0 outline-0"
                            {...field}
                          />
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
                            placeholder="name@example.com"
                            className="bg-white ring-0 border-0 outline-0"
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
                            placeholder="+254 700 000 000"
                            className="bg-white ring-0 border-0 outline-0"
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
                          <FormControl className="bg-white ring-0 border-0 outline-0">
                            <SelectTrigger>
                              <SelectValue placeholder="Select a nook" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-gray-100">
                            <SelectItem value="Mwanga">
                              Mwanga (Light)
                            </SelectItem>
                            <SelectItem value="Amani">Amani (Peace)</SelectItem>
                            <SelectItem value="Imani">Imani (Faith)</SelectItem>
                            <SelectItem value="Baraka">
                              Baraka (Blessing)
                            </SelectItem>
                            <SelectItem value="Shangwe">
                              Shangwe (Joy)
                            </SelectItem>
                            <SelectItem value="Tumaini">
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
                          <Card className="w-full sm:w-fit bg-white ring-0 border-0 outline-0">
                            <CardContent className="">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={{ before: new Date() }}
                                className="w-full "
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
                              <Input
                                type="time"
                                className="w-fit bg-white ring-0 border-0 outline-0"
                                {...field}
                              />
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
                              <Input
                                type="time"
                                className="w-fit bg-white ring-0 border-0 outline-0"
                                {...field}
                              />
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
                        <FormLabel>
                          How would you like to use your nook?
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Your message goes here"
                            className="resize-none min-h-[120px] bg-white ring-0 border-0 outline-0"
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
                    className="bg-green-900 w-full text-white py-4 cursor-pointer"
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
