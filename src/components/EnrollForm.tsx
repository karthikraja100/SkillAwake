import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Loader2, Send, Rocket, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  course: z.string().min(1, "Please select a course"),
  collegeName: z.string().min(3, "College name is required"),
  year: z.string().min(1, "Year of study is required"),
  idProofLink: z.string().url("Please enter a valid link (e.g., Google Drive link)").optional().or(z.literal("")),
  message: z.string().optional(),
  voucherCode: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const courses = [
  "Web Design Fundamentals",
  "Core Python Mastery",
  "Core Java Foundations",
  "Data Analytics & PowerBI",
  "Advanced Python & ML",
  "Advanced Java & Spring Boot",
  "Full Stack Web Dev (MERN)",
  "ERPNext Implementation",
];

// CRITICAL: You must replace this with your "Web App URL" from Google Apps Script deployment.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzH2fdIcD9yldnP8x0gSyUNZezFK7K2W8ISzoQL6a_4BbXz-7bbQv9C60zY33e2nZh3/exec";

export function EnrollForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      course: "",
      collegeName: "",
      year: "",
      idProofLink: "",
      message: "",
      voucherCode: "",
    },
  });

  const selectedCourse = form.watch("course");
  const isEligibleForCoupon = [
    "Core Java Foundations",
    "Data Analytics & PowerBI",
    "Advanced Python & ML",
    "Advanced Java & Spring Boot",
    "Full Stack Web Dev (MERN)",
    "ERPNext Implementation"
  ].includes(selectedCourse);

  useEffect(() => {
    const courseParam = searchParams.get("course");
    if (courseParam) {
      const matchedCourse = courses.find(
        (c) => c.toLowerCase().includes(courseParam.toLowerCase()) || c === courseParam
      );
      if (matchedCourse) {
        form.setValue("course", matchedCourse);
      }
    }
  }, [searchParams, form]);

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      const submitValues = {
        ...values,
        voucherCode: isEligibleForCoupon ? values.voucherCode : "",
      };

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify(submitValues),
      });

      setIsSuccess(true);
      toast.success("Enrollment request sent successfully!");
      form.reset();
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to send enrollment request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center p-8 glass-strong rounded-3xl border border-primary/20"
      >
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} className="text-primary" />
        </div>
        <h2 className="text-2xl font-bold font-display mb-4">Enrollment Sent!</h2>
        <p className="text-muted-foreground mb-8">
          Thank you for choosing SkillAwake. Our team will verify your details and contact you shortly.
        </p>
        <Button onClick={() => navigate("/")} className="gradient-primary-bg">
          Back to Home
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="glass-strong p-6 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <Rocket size={120} className="rotate-45" />
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} className="glass-strong" />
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
                    <Input placeholder="john@example.com" {...field} className="glass-strong" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="+91 98765 43210" {...field} className="glass-strong" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="course"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select Course</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="glass-strong">
                        <SelectValue placeholder="Choose a course" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course} value={course}>
                          {course}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="collegeName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>College Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. IIT Madras" {...field} className="glass-strong" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="year"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Year of Study</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 1st Year, CSE" {...field} className="glass-strong" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="idProofLink"
            render={({ field }) => (
              <FormItem>
                <FormLabel>College ID Proof Link (Google Drive / One Drive)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Paste the link to your ID card here..."
                    {...field}
                    className="glass-strong"
                  />
                </FormControl>
                <p className="text-[10px] text-muted-foreground italic">
                  * Required to verify eligibility for the ₹99 first-year offer. Please ensure the link is shared as "Anyone with link can view".
                </p>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Additional Message (Optional)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us about your goals..."
                    className="min-h-[80px] glass-strong"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {isEligibleForCoupon && (
            <FormField
              control={form.control}
              name="voucherCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Voucher / Promo Code (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. SKILL200"
                      {...field}
                      className="glass-strong uppercase" // uppercase makes it look like a promo code
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          <Button
            type="submit"
            className="w-full gradient-primary-bg h-12 text-lg font-bold group"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...
              </>
            ) : (
              <>
                Send Enrollment Request
                <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
