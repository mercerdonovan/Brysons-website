import { ThemeToggle } from "@/components/theme/theme-toggle";
import { ProfileHero } from "@/components/profile/profile-hero";
import { LinkList } from "@/components/links/link-list";
import { SocialRow } from "@/components/links/social-row";
import { BookingCard } from "@/components/booking/booking-card";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="site-shell relative isolate flex min-h-screen flex-col overflow-hidden">
      <div aria-hidden className="stage-lines" />
      <div aria-hidden className="ambient-field" />
      <div aria-hidden className="edge-light" />
      <div aria-hidden className="bg-grain" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1060px] flex-1 flex-col px-4 pb-5 pt-[max(0.875rem,env(safe-area-inset-top))] sm:px-6 sm:pb-6 lg:px-8">
        <header className="flex min-h-11 items-center justify-end">
          <ThemeToggle />
        </header>

        <div className="grid flex-1 items-start gap-7 pt-4 sm:gap-9 sm:pt-7 lg:grid-cols-[minmax(310px,0.9fr)_minmax(390px,470px)] lg:items-center lg:gap-16 lg:pt-9 xl:grid-cols-[minmax(360px,0.92fr)_minmax(420px,480px)]">
          <section className="profile-stage flex flex-col items-center lg:min-h-[620px] lg:items-start lg:justify-center">
            <ProfileHero />
          </section>

          <section className="link-stage w-full lg:pt-5">
            <LinkList />

            <div className="premium-divider my-6 sm:my-7" />

            <SocialRow />

            <div className="mt-6 w-full sm:mt-7">
              <BookingCard />
            </div>
          </section>
        </div>

        <Footer />
      </div>
    </main>
  );
}
