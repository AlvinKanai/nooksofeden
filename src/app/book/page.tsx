"use client"

import Image from 'next/image'
import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardFooter} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FaComment, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const FormSchema = z.object({
  name: z.string().min(2, {
    message: "Full Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email.",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 characters.",
  }),
  nook: z.string({
    required_error: "Please select a nook.",
  }),
  date: z.date({
    required_error: "A date is required.",
  }),
  timeFrom: z.string(),
  timeTo: z.string(),
  message: z.string().optional(),
});


const BookingPage = () => {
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
    }
  })

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    console.log(data)
    toast("Your nook has been booked successfully", {
      description: new Date().toDateString(),
      duration: 8000,
      action: {
        label: "View Email",
        onClick: () => {console.log("Success")},
      },
    })
  }

  return (
    <section className="mx-8 lg:mx-56">
      <div className="w-full bg-[#f7f6f4] p-10 rounded-2xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <h2 className="text-3xl font-bold mb-4">Let's book your Nook</h2>
              <p className="mb-8">Fill out the form and we'll get back to you within 24 hours to discuss your booking or answer your questions</p>
              <div className="space-y-8">
                <div className="flex flex-col lg:flex-row gap-6 justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-center w-12 h-12 p-4 bg-[#ecebe4] rounded-lg ">
                      <FaComment className= "text-green-700 text-lg" />
                    </div>
                    <h4 className="font-bold">Reach Out to Us</h4>
                    <span>Drop us a message anytime</span>
                    <a href='mailto:hello@nooksofeden.com' className="block text-green-900">hello@nooksofeden.com</a>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-center w-12 h-12 p-2 bg-[#ecebe4] rounded-lg ">
                      <FaPhone className= "text-green-900 text-lg" />
                    </div>
                    <h4 className="font-bold">Call Us</h4>
                    <span>Give us a call - We're here for you.</span>
                    <a href='tel:0740763453' className="block text-green-900">0740 763 453</a>
                  </div>
                </div>
                
                
                <div className="flex flex-col lg:flex-row gap-4 md:items-center justify-between w-full bg-[#ecebe4] p-10 rounded-xl border-2 border-gray-400 ">
                  <div className="flex flex-col gap-2">
                    <h4 className="font-bold">Business Hours</h4>
                    <div className="border-t border-gray-400 my-2"></div>
                    <div>MON - SAT: 8 am - 6 pm</div>
                    <div className="border-t border-gray-400 my-2"></div>
                    <button className="flex items-center gap-2 bg-green-900 text-white p-3 rounded-lg w-fit">
                      <a href='https://maps.app.goo.gl/SzkLftB8keoXrGTA6' target="_blank" rel="noopener noreferrer">
                        Map Location 
                      </a>
                      <FaMapMarkerAlt className="text-lg" />
                    </button>
                  </div>
                  <div className="lg:w-56 lg:h-56 bg-amber-700 rounded-lg">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className="object-cover w-full lg:w-56 lg:h-56 rounded-lg" alt="Nooks video" width={100} height={100} />
                  </div>
                </div>
                
              </div>
            </div>
            <div className="bg-[#ecebe4] rounded-xl p-10 ">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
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
                          <Input placeholder="Your email address" {...field} />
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
                          <Input placeholder="Your phone number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="nook"
                    render={({ field}) => (
                      <FormItem>
                        <FormLabel>Select a Nook</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a nook" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-gray-100 ">
                            <SelectItem value="mwanga">Mwanga (Light)</SelectItem>
                            <SelectItem value="amani">Amani (Peace)</SelectItem>
                            <SelectItem value="imani">Imani (Faith)</SelectItem>
                            <SelectItem value="baraka">Baraka (Blessing)</SelectItem>
                            <SelectItem value="shangwe">Shangwe (Joy)</SelectItem>
                            <SelectItem value="tumaini">Tumaini (Hope)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex flex-col lg:flex-row gap-4 lg:gap-10">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date</FormLabel>
                          <Card className="w-fit py-4">
                            <CardContent className="px-4">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={{
                                  before: new Date(),
                                }}
                                className="bg-transparent p-0"
                              />
                            </CardContent>
                          </Card>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex flex-col gap-4 w-fit">
                      <FormField
                        control={form.control}
                        name="timeFrom"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Start Time</FormLabel>
                            <FormControl>
                              <Input type="time" {...field}/>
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
                              <Input type="time" {...field}  />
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
                            className="resize-none "
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="bg-green-900 w-full text-white py-2">Submit</Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookingPage
