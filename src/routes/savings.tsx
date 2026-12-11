import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, CheckCircle2, FileText, ShieldCheck, ClipboardCheck, Hand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RoiRace } from "@/components/landing/roi-race";
import { absoluteUrl } from "@/lib/site-url";
import { BRAND_CREDIT } from "@/lib/brand";
import { APP_MINUTES_PER_SURVEY, PHOTOS_PER_MANUAL_HOUR, yearlySaving } from "@/lib/landing/savings";

const TITLE = "instructBrain — what site write-ups really cost you";
const DESCRIPTION =
  "See the time and money instructBrain hands back: photos in, client-ready UK construction report out, in minutes. Start with 3 free reports.";

export const Route = createFileRoute("/savings")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/savings") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/savings") }],
  }),
  component: SavingsLanding,
});

const SURVEYS = [1, 5, 20];
const RATES = [250, 400, 600];
const PHOTOS = 150;
const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });

function SavingsLanding() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="glass-panel sticky top-0 z-30 border-x-0 border-t-0">
        <div className="shell-container grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4">
          <Link to="/" className="wordmark min-w-0 truncate text-lg">
            <span className="text-foreground">instruct</span>
            <span className="text-brand-accent">Brain</span>
          </Link>
          <Button variant="outline" asChild>
            <Link to="/auth/sign-in">Sign in</Link>
          </Button>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section className="shell-container flex min-h-[68dvh] flex-col justify-center pb-12 pt-10 text-center">
          <p className="eyebrow">For UK site managers and surveyors</p>
          <h1 className="editorial-title mx-auto mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
            Photos in. Report out. <span className="text-brand-accent-ink">Minutes, not days.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground/85">
            Stop writing up site photos at night. instructBrain turns a site walk into a
            client-ready report you check, confirm and send yourself.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3">
            <Button size="lg" className="min-h-12 w-full max-w-sm text-base" asChild>
              <Link to="/auth/sign-up">
                Start with 3 free reports <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground">No card needed.</p>
          </div>
        </section>

        <section className="py-14" aria-labelledby="matrix-heading">
          <div className="shell-container">
            <p className="eyebrow">Cost-saving matrix</p>
            <h2 id="matrix-heading" className="editorial-title mt-3 text-3xl font-bold sm:text-4xl">
              What one year of write-ups costs you
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Saved per year with {PHOTOS}-photo surveys. Assumes about one hour of write-up per{" "}
              {PHOTOS_PER_MANUAL_HOUR} photos by hand, and {APP_MINUTES_PER_SURVEY} minutes per survey
              with instructBrain.
            </p>
            <div className="mt-8 rounded-lg border border-border bg-surface-raised">
              <table className="w-full table-fixed text-xs sm:text-sm">
                <caption className="sr-only">Days and money saved per year</caption>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="p-2 text-left sm:p-4">Surveys a month</th>
                    {RATES.map((rate) => (
                      <th key={rate} scope="col" className="p-2 text-right sm:p-4">
                        {money.format(rate)}<span className="block font-normal">day rate</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SURVEYS.map((surveys) => {
                    const days = Math.round(yearlySaving(PHOTOS, surveys, 0).days);
                    return (
                      <tr key={surveys} className="border-b border-border last:border-0">
                        <th scope="row" className="p-2 text-left sm:p-4">
                          <span className="block text-base font-bold">{surveys}</span>
                          <span className="text-muted-foreground">{days} days back a year</span>
                        </th>
                        {RATES.map((rate) => (
                          <td key={rate} className="p-2 text-right text-xs font-bold tabular-nums text-brand-accent-ink sm:p-4 sm:text-lg">
                            {money.format(yearlySaving(PHOTOS, surveys, rate).money)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Illustrative labour-value estimates, not guaranteed cash savings. Based on an eight-hour
              day, before subscription costs. Larger totals represent team capacity, not one person's working year;
              actual time depends on survey complexity and human review.
            </p>
            <h3 className="editorial-title mt-14 text-2xl font-bold">Try your own numbers</h3>
            <div className="mt-8">
              <RoiRace />
            </div>
          </div>
        </section>

        <section className="shell-container py-14" aria-labelledby="steps-heading">
          <p className="eyebrow">How it works</p>
          <h2 id="steps-heading" className="editorial-title mt-3 text-3xl font-bold sm:text-4xl">Three steps</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { icon: Camera, img: "/3d/hard-hat-t.png", t: "Take photos", d: "On your phone, on site. Photos are saved as you go." },
              { icon: CheckCircle2, img: "/3d/blueprints-t.png", t: "Check the findings", d: "AI drafts findings for you to check. Manual templates leave the wording to you." },
              { icon: FileText, img: "/3d/clipboard-t.png", t: "Send the PDF", d: "A client-ready report, sent when you press Send." },
            ].map(({ img, t, d }, i) => (
              <li key={t} className="glass-panel rounded-lg p-6">
                <img src={img} alt="" width={72} height={72} loading="lazy" className="size-18 object-contain" />
                <h3 className="mt-4 text-lg font-bold">{i + 1}. {t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="shell-container py-14" aria-labelledby="diff-heading">
          <p className="eyebrow">Why instructBrain</p>
          <h2 id="diff-heading" className="editorial-title mt-3 text-3xl font-bold sm:text-4xl">Built to stand up to scrutiny</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { icon: ClipboardCheck, t: "Weekly compliance register", d: "Six checks on a regular cycle, kept in one record." },
              { icon: ShieldCheck, t: "Real regulation references", d: "Findings point to the health and safety and building regulations that apply." },
              { icon: Hand, t: "A person presses Send", d: "Nothing goes out on its own. Every report and every trade is confirmed by you." },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} className="glass-panel rounded-lg p-6">
                <Icon aria-hidden="true" className="size-8 text-brand-accent-ink" />
                <h3 className="mt-4 text-lg font-bold">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="shell-container py-14" aria-labelledby="price-heading">
          <p className="eyebrow">Pricing</p>
          <h2 id="price-heading" className="editorial-title mt-3 text-3xl font-bold sm:text-4xl">Priced in reports</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { n: "Free", p: "£0", d: "Your first 3 reports." },
              { n: "Standard", p: "£49", d: "For regular site work." },
              { n: "Pro", p: "£99", d: "For busy teams." },
            ].map((tier) => (
              <li key={tier.n} className="glass-panel rounded-lg p-6">
                <h3 className="text-lg font-bold">{tier.n}</h3>
                <p className="editorial-title mt-3 text-3xl font-bold">
                  {tier.p}
                  {tier.p !== "£0" ? <span className="text-base font-medium text-muted-foreground">/month</span> : null}
                </p>
                <p className="mt-2 text-muted-foreground">{tier.d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex justify-center">
            <Button size="lg" className="min-h-12 w-full max-w-sm text-base" asChild>
              <Link to="/auth/sign-up">
                Start with 3 free reports <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="shell-container py-8 text-center text-xs text-muted-foreground">{BRAND_CREDIT}</footer>
    </div>
  );
}
