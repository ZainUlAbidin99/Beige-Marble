import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LanguageSEO from "@/components/seo/LanguageSEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { t } = useTranslation();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Required fields missing",
        description: "Please enter your name, email, and message.",
        variant: "destructive",
      });
      return;
    }

    const message = [
      "New enquiry from Beige Marble website:",
      "",
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || "Not provided"}`,
      "",
      `Message: ${formData.message}`,
    ].join("\n");

    window.open(`https://wa.me/971506124240?text=${encodeURIComponent(message)}`, "_blank");

    toast({
      title: "Message ready",
      description: "Your enquiry has been opened in WhatsApp.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <LanguageSEO
        title={t("contact.title")}
        description={t("contact.subtitle")}
        keywords="contact, beige marble, marble quotes, marble samples"
      />

      <Navbar />

      <main className="flex-1">
        <section className="py-12 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
              {t("contact.title")}
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              {t("contact.subtitle")}
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  {t("contact.sendMessage")}
                </h2>

                <Card>
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t("contact.name")}
                        </label>
                        <Input
                          value={formData.name}
                          onChange={(event) =>
                            setFormData((prev) => ({ ...prev, name: event.target.value }))
                          }
                          placeholder={t("contact.name")}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t("contact.email")}
                        </label>
                        <Input
                          type="email"
                          value={formData.email}
                          onChange={(event) =>
                            setFormData((prev) => ({ ...prev, email: event.target.value }))
                          }
                          placeholder="your@email.com"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t("contact.phone")}
                        </label>
                        <Input
                          value={formData.phone}
                          onChange={(event) =>
                            setFormData((prev) => ({ ...prev, phone: event.target.value }))
                          }
                          placeholder="+971 50 612 4240"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t("contact.message")}
                        </label>
                        <Textarea
                          value={formData.message}
                          onChange={(event) =>
                            setFormData((prev) => ({ ...prev, message: event.target.value }))
                          }
                          placeholder={t("contact.messagePlaceholder")}
                          rows={5}
                          required
                        />
                      </div>

                      <Button variant="premium" size="lg" className="w-full" type="submit">
                        {t("contact.sendButton")}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  {t("contact.contactInfo")}
                </h2>

                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <Phone className="h-6 w-6 text-accent mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {t("contact.phoneLabel")}
                        </h3>
                        <p className="text-muted-foreground">{t("contact.phoneNumber")}</p>
                        <p className="text-sm text-muted-foreground">{t("contact.phoneHours")}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <Mail className="h-6 w-6 text-accent mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {t("contact.emailLabel")}
                        </h3>
                        <p className="text-muted-foreground">{t("contact.emailAddress")}</p>
                        <p className="text-sm text-muted-foreground">{t("contact.emailReply")}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                      <MapPin className="h-6 w-6 text-accent mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {t("contact.shippingLabel")}
                        </h3>
                        <p className="text-muted-foreground">{t("contact.shippingDescription")}</p>
                        <p className="text-sm text-muted-foreground">{t("contact.shippingDetails")}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}