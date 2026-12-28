import AnimatedHero from "@/components/AnimatedHero";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import FaqSection from "@/components/FaqSection";
import { getTransformations, getFaqs, getResearchList } from "@/lib/store";
import { StepByStepCoaching } from "@/components/StepByStepCoaching";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [transformations, faqs, researchList] = await Promise.all([
    getTransformations(),
    getFaqs(),
    getResearchList(),
  ]);
  return (
    <div className="overflow-x-clip">
      {/* 1. Header / Hero Section (DFD Studio) */}
      <AnimatedHero researchCount={researchList.length} />

      {/* 2. Pacchetti Principali con scroll animato */}
      <StepByStepCoaching />

      {/* 3. Risultati Clienti: Prima e Dopo affiancati */}
      <BeforeAfterSection cases={transformations} />

      {/* 4. Recensioni Google */}
      <GoogleReviewsSection />

      {/* 5. Domande Frequenti */}
      <FaqSection faqs={faqs} />
    </div>
  );
}
