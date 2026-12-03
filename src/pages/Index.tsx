import { usePageTitle } from '@/hooks/usePageTitle';
import Hero from '@/components/sections/Hero';
import HowItWorks from '@/components/sections/HowItWorks';
import SampleDealDrop from '@/components/sections/SampleDealDrop';
import ClosingCta from '@/components/sections/ClosingCta';

export default function Index() {
  usePageTitle();

  return (
    <>
      <Hero />
      <SampleDealDrop />
      <HowItWorks />
      <ClosingCta />
    </>
  );
}
