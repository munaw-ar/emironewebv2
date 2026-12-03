import { usePageTitle } from '@/hooks/usePageTitle';
import Hero from '@/components/sections/Hero';
import SampleDealDrop from '@/components/sections/SampleDealDrop';
import HowItWorks from '@/components/sections/HowItWorks';
import Terms from '@/components/sections/Terms';
import ClosingCta from '@/components/sections/ClosingCta';

export default function Index() {
  usePageTitle();

  return (
    <>
      <Hero />
      <SampleDealDrop />
      <HowItWorks />
      <Terms />
      <ClosingCta />
    </>
  );
}
