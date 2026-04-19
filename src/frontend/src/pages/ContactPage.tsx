import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PageBanner } from "../components/PageBanner";
import { PublicLayout } from "../components/PublicLayout";
import { useSubmitContact } from "../hooks/useQueries";

const staffContacts = [
  { sn: 1, role: "Manager", name: "John Ruokuongulie", contact: "8837426161" },
  {
    sn: 2,
    role: "P.S. to Principal",
    name: "Zeluosielie Kehie",
    contact: "7628841842",
  },
  {
    sn: 3,
    role: "Diploma Course",
    name: "Libeni Yanthan",
    contact: "7005162525",
  },
  {
    sn: 4,
    role: "Community College Courses",
    name: "Er. Imnayanger Imchen",
    contact: "9612160188",
  },
  {
    sn: 5,
    role: "DDUGKY (Short term Courses)",
    name: "Er. Ebipeni Ezung",
    contact: "9612160771",
  },
  {
    sn: 6,
    role: "Computer Training Courses",
    name: "Jitendra Kumar Yadav",
    contact: "7005661094",
  },
  {
    sn: 7,
    role: "Job Orders & Follow-ups",
    name: "Mezovolhou Marcus Ovung",
    contact: "9362158044",
  },
  {
    sn: 8,
    role: "Workshop Section",
    name: "Guneshwor Singh",
    contact: "9856143430",
  },
  { sn: 9, role: "Enquiry", name: "Zhosahu Vero", contact: "8413870785" },
  { sn: 10, role: "Reception Desk", name: "Tsuvochang", contact: "9856928059" },
  {
    sn: 11,
    role: "Placement Officer",
    name: "P Sorenthung Kithan",
    contact: "9089995507",
  },
];

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { mutate: submitContact, isPending } = useSubmitContact();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact(
      {
        name: form.name,
        email: form.email,
        message: `Subject: ${form.subject}\n\n${form.message}`,
      },
      {
        onSuccess: () => {
          toast.success(
            "Message sent successfully! We will get back to you soon.",
          );
          setForm({ name: "", email: "", subject: "", message: "" });
        },
        onError: () => toast.error("Failed to send message. Please try again."),
      },
    );
  };

  return (
    <PublicLayout>
      <PageBanner title="Contact Us" breadcrumbs={[{ label: "Contact Us" }]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Info row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: MapPin,
              label: "Address",
              value:
                "New Industrial Estate, Sub-Jail Junction (Tinali), NH-36 Diphu Road, Dimapur: Nagaland – 797113",
            },
            {
              icon: Phone,
              label: "Tele-Fax",
              value: "03862-248008\n09436005766 (mob.)",
            },
            { icon: Mail, label: "Email", value: "nttcdimapur@gmail.com" },
            {
              icon: Clock,
              label: "Office Hours",
              value: "9:00 a.m. to 5:00 p.m.\nMonday to Saturday",
            },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="bg-white rounded-xl border border-border shadow-sm p-5 flex items-start gap-3"
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "#0f1e3d" }}
              >
                <Icon className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-bold text-xs uppercase tracking-wide text-muted-foreground">
                  {label}
                </div>
                <div className="text-sm text-foreground font-medium mt-1 whitespace-pre-line">
                  {value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Official Address */}
        <div className="bg-secondary/30 rounded-xl border border-border p-5">
          <h3 className="font-bold text-sm text-foreground mb-1">
            Official Address
          </h3>
          <p className="text-muted-foreground text-sm">
            Er. Petehetuo Miasalhou, Principal, NTTC, New Industrial Estate,
            Sub-Jail Junction (Tinali), NH-36 Diphu Road, Dimapur: Nagaland –
            797113
          </p>
        </div>

        {/* Staff Table */}
        <section>
          <h2 className="font-display font-bold text-xl text-foreground mb-5">
            Staff Contacts
          </h2>
          <div className="rounded-xl overflow-hidden border border-border shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm" data-ocid="contact.table">
                <thead>
                  <tr
                    style={{
                      background: "linear-gradient(135deg, #0f1e3d, #162d55)",
                    }}
                  >
                    {["SN", "Particulars", "Name", "Contact No."].map((h) => (
                      <th
                        key={h}
                        className="text-left px-5 py-3 text-white font-semibold text-xs uppercase tracking-wide"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {staffContacts.map((s) => (
                    <tr
                      key={s.sn}
                      data-ocid={`contact.row.${s.sn}`}
                      className={
                        s.sn % 2 === 0 ? "bg-secondary/30" : "bg-white"
                      }
                    >
                      <td className="px-5 py-3 text-muted-foreground font-medium">
                        {s.sn}
                      </td>
                      <td className="px-5 py-3 text-foreground">{s.role}</td>
                      <td className="px-5 py-3 font-semibold text-foreground">
                        {s.name}
                      </td>
                      <td className="px-5 py-3">
                        <a
                          href={`tel:${s.contact}`}
                          className="text-primary font-semibold hover:underline"
                        >
                          {s.contact}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="font-display font-bold text-xl text-foreground mb-5">
              Send Us a Message
            </h2>
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl border border-border shadow-sm p-6 space-y-4"
              data-ocid="contact.modal"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label
                    htmlFor="contact-name"
                    className="text-xs font-semibold uppercase tracking-wide"
                  >
                    Your Name *
                  </Label>
                  <Input
                    id="contact-name"
                    data-ocid="contact.input"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    required
                    className="mt-1.5"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="contact-email"
                    className="text-xs font-semibold uppercase tracking-wide"
                  >
                    Your Email *
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    data-ocid="contact.input"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    required
                    className="mt-1.5"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <Label
                  htmlFor="contact-subject"
                  className="text-xs font-semibold uppercase tracking-wide"
                >
                  Subject
                </Label>
                <Input
                  id="contact-subject"
                  data-ocid="contact.input"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, subject: e.target.value }))
                  }
                  className="mt-1.5"
                  placeholder="Subject of your message"
                />
              </div>
              <div>
                <Label
                  htmlFor="contact-message"
                  className="text-xs font-semibold uppercase tracking-wide"
                >
                  Your Message *
                </Label>
                <Textarea
                  id="contact-message"
                  data-ocid="contact.textarea"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  required
                  className="mt-1.5 min-h-[120px]"
                  placeholder="Write your message here..."
                />
              </div>
              <Button
                type="submit"
                disabled={isPending}
                data-ocid="contact.submit_button"
                className="w-full"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </Button>
            </form>
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-foreground mb-5">
              Location Map
            </h2>
            <div className="rounded-xl overflow-hidden border border-border shadow-sm h-[400px]">
              <iframe
                src="https://maps.google.com/maps?q=NTTC+Dimapur+Nagaland&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="NTTC Location Map"
              />
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
