import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LanguageSEO from "@/components/seo/LanguageSEO";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Award, Globe, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Shield,
      title: t("about.qualityAssured"),
      description: t("about.qualityDesc"),
    },
    {
      icon: Award,
      title: t("about.industryExperts"),
      description: t("about.expertsDesc"),
    },
    {
      icon: Globe,
      title: t("about.globalSourcing"),
      description: t("about.sourcingDesc"),
    },
    {
      icon: Users,
      title: t("about.customerFirst"),
      description: t("about.customerDesc"),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <LanguageSEO
        title={t("about.title")}
        description={t("about.subtitle")}
        keywords="about beige marble, marble supplier UAE, natural stone company, beige marble experts"
      />

      <Navbar />

      <main className="flex-1">
        <section className="py-12 md:py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6 text-center">
              {t("about.title")}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground text-center max-w-3xl mx-auto">
              {t("about.subtitle")}
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 md:mb-8">
                {t("about.ourStory")}
              </h2>

              <div className="prose prose-lg max-w-none space-y-4 text-muted-foreground">
                <p className="text-base md:text-lg leading-relaxed">
                  {t("about.story1")}
                </p>
                <p className="text-base md:text-lg leading-relaxed">
                  {t("about.story2")}
                </p>
                <p className="text-base md:text-lg leading-relaxed">
                  {t("about.story3")}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8 md:mb-12 text-center">
              {t("about.whyChooseUs")}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <Card
                    key={index}
                    className="text-center hover:shadow-[var(--shadow-elegant)] transition-all duration-300"
                  >
                    <CardContent className="p-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                        <Icon className="h-8 w-8 text-accent" />
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm md:text-base text-muted-foreground">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 md:mb-8">
                {t("about.ourCommitment")}
              </h2>

              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg md:text-xl font-semibold text-foreground mb-3">
                      {t("about.qualityFirst")}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {t("about.qualityFirstDesc")}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg md:text-xl font-semibold text-foreground mb-3">
                      {t("about.sustainability")}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {t("about.sustainabilityDesc")}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg md:text-xl font-semibold text-foreground mb-3">
                      {t("about.customerSatisfaction")}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {t("about.satisfactionDesc")}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}