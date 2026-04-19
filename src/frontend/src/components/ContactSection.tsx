import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Staff } from "../backend.d";
import { useSubmitContact } from "../hooks/useQueries";

const DEFAULT_STAFF = [
  { sn: 1, dept: "Manager", name: "John Ruokuongulie", contact: "8837426161" },
  {
    sn: 2,
    dept: "P.S. to Principal",
    name: "Zeluosielie Kehie",
    contact: "7628841842",
  },
  {
    sn: 3,
    dept: "Diploma Course",
    name: "Libeni Yanthan",
    contact: "7005162525",
  },
  {
    sn: 4,
    dept: "Community College Courses",
    name: "Er. Imnayanger Imchen",
    contact: "9612160188",
  },
  {
    sn: 5,
    dept: "DDUGKY (Short term Courses)",
    name: "Er. Ebipeni Ezung",
    contact: "9612160771",
  },
  {
    sn: 6,
    dept: "Computer Training courses",
    name: "Jitendra Kumar Yadav",
    contact: "7005661094",
  },
  {
    sn: 7,
    dept: "Job Orders & follow-ups",
    name: "Mezovolhou Marcus Ovung",
    contact: "9362158044",
  },
  {
    sn: 8,
    dept: "Workshop Section",
    name: "Guneshwor Singh",
    contact: "9856143430",
  },
  { sn: 9, dept: "Enquiry", name: "Zhosahu Vero", contact: "8413870785" },
  { sn: 10, dept: "Reception Desk", name: "Tsuvochang", contact: "9856928059" },
  {
    sn: 11,
    dept: "Placement Officer",
    name: "P Sorenthung Kithan",
    contact: "9089995507",
  },
];

interface Props {
  staff?: Staff[];
}

export function ContactSection({ staff }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { mutate: submitContact, isPending } = useSubmitContact();

  // Map backend staff to table format if available
  const tableStaff =
    staff && staff.length > 0
      ? staff.map((s, i) => ({
          sn: i + 1,
          dept: s.department,
          name: s.name,
          contact: s.bio, // contact number stored in bio field
        }))
      : DEFAULT_STAFF;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact(
      { name, email, message },
      {
        onSuccess: () => {
          toast.success(
            "Message sent successfully! We will get back to you soon.",
          );
          setName("");
          setEmail("");
          setMessage("");
        },
        onError: () => toast.error("Failed to send message. Please try again."),
      },
    );
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/10 text-gold-dark text-xs font-bold uppercase tracking-widest mb-4">
            Get In Touch
          </span>
          <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mb-3">
            Contact Us
          </h2>
          <p className="text-muted-foreground text-sm">
            Reach out to the relevant department directly or send us a message.
          </p>
        </div>

        {/* Info cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-navy text-white rounded-xl p-5 flex gap-4">
            <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-sm mb-1">Address</div>
              <div className="text-white/70 text-xs leading-relaxed">
                New Industrial Estate, Sub-Jail Junction (Tinali), NH-36 Diphu
                Road, Dimapur: Nagaland – 797113
              </div>
            </div>
          </div>
          <div className="bg-navy text-white rounded-xl p-5 flex gap-4">
            <Mail className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-sm mb-1">Email</div>
              <div className="text-white/70 text-xs">nttcdimapur@gmail.com</div>
              <div className="font-bold text-sm mt-3 mb-1">Principal</div>
              <div className="text-white/70 text-xs">
                Er. Petehetuo Miasalhou
              </div>
            </div>
          </div>
          <div className="bg-navy text-white rounded-xl p-5 flex gap-4">
            <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-sm mb-1">Office Hours</div>
              <div className="text-white/70 text-xs">Monday – Friday</div>
              <div className="text-white font-semibold text-sm">
                9:00 AM – 5:00 PM
              </div>
            </div>
          </div>
          <div className="bg-navy text-white rounded-xl p-5 flex gap-4">
            <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-sm mb-2">Quick Contact</div>
              <div className="text-white/70 text-xs">Reception: 9856928059</div>
              <div className="text-white/70 text-xs mt-1">
                Enquiry: 8413870785
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Staff Table */}
          <div>
            <h3 className="font-display font-bold text-navy text-xl mb-5">
              Department Contacts
            </h3>
            <div className="rounded-xl border border-border overflow-hidden shadow-sm">
              <table className="w-full text-sm" data-ocid="contact.table">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="px-4 py-3 text-left text-xs font-semibold w-8">
                      SN
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold">
                      Department
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold">
                      Contact
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableStaff.map((s, i) => (
                    <tr
                      key={s.sn}
                      data-ocid={`contact.row.${i + 1}`}
                      className={`border-t border-border ${
                        i % 2 === 0 ? "bg-white" : "bg-background"
                      } hover:bg-gold/5 transition-colors`}
                    >
                      <td className="px-4 py-2.5 text-muted-foreground text-xs">
                        {s.sn}
                      </td>
                      <td className="px-4 py-2.5 text-foreground/80 text-xs">
                        {s.dept}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-navy text-xs">
                        {s.name}
                      </td>
                      <td className="px-4 py-2.5 text-foreground/80 text-xs font-mono">
                        {s.contact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="font-display font-bold text-navy text-xl mb-5">
              Send Us a Message
            </h3>
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              data-ocid="contact.modal"
            >
              <div>
                <Label
                  htmlFor="contact-name"
                  className="text-xs font-semibold text-navy mb-1.5 block"
                >
                  Full Name
                </Label>
                <Input
                  id="contact-name"
                  data-ocid="contact.input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <Label
                  htmlFor="contact-email"
                  className="text-xs font-semibold text-navy mb-1.5 block"
                >
                  Email Address
                </Label>
                <Input
                  id="contact-email"
                  data-ocid="contact.input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <Label
                  htmlFor="contact-message"
                  className="text-xs font-semibold text-navy mb-1.5 block"
                >
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  data-ocid="contact.textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message or enquiry..."
                  rows={5}
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={isPending}
                data-ocid="contact.submit_button"
                className="w-full bg-navy hover:bg-navy-dark text-white font-bold py-5 flex items-center justify-center gap-2"
              >
                {isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {isPending ? "Sending..." : "Send Message"}
              </Button>
              {isPending && (
                <div data-ocid="contact.loading_state" className="hidden" />
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
