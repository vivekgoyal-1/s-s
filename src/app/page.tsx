import { Gate } from "@/components/sections/Gate";
import { Hero } from "@/components/sections/Hero";
import { FamilyInvitation } from "@/components/sections/FamilyInvitation";
import { CoupleIntroduction } from "@/components/sections/CoupleIntroduction";
import { FilmScreening } from "@/components/sections/FilmScreening";
import { PreWedding } from "@/components/sections/PreWedding";
import { WeddingDay } from "@/components/sections/WeddingDay";
import { FamilyBlessings } from "@/components/sections/FamilyBlessings";
import { SpecialInvitations } from "@/components/sections/SpecialInvitations";
import { Venue } from "@/components/sections/Venue";
import { Countdown } from "@/components/sections/Countdown";
import { Rsvp } from "@/components/sections/Rsvp";
import { ClosingLanterns } from "@/components/sections/ClosingLanterns";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Gate />
      <main>
        {/* I — Arrival */}
        <Hero />
        {/* II — The Invitation */}
        <FamilyInvitation />
        {/* III — The Couple */}
        <CoupleIntroduction />
        {/* Intermission — The Film */}
        <FilmScreening />
        {/* IV — The Overture (pre-wedding) */}
        <PreWedding />
        {/* V — The Wedding Day */}
        <WeddingDay />
        {/* VI — Blessings */}
        <FamilyBlessings />
        {/* VII — Special Invitations */}
        <SpecialInvitations />
        {/* Setting — Venue */}
        <Venue />
        {/* Anticipation — Countdown */}
        <Countdown />
        {/* VIII — RSVP */}
        <Rsvp />
        {/* IX — Final Blessings */}
        <ClosingLanterns />
        <Footer />
      </main>
    </>
  );
}
