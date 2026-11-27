import { usePageTitle } from '@/hooks/usePageTitle';
import Hero from '@/components/sections/Hero';
import HowItWorks from '@/components/sections/HowItWorks';
import SampleDealDrop from '@/components/sections/SampleDealDrop';
import WhoItsFor from '@/components/sections/WhoItsFor';
import TermsLine from '@/components/sections/TermsLine';
import ClosingCta from '@/components/sections/ClosingCta';

export default function Index() {
  usePageTitle();

  return (
    <>
      <Hero />
      <HowItWorks />
      <SampleDealDrop />
      <WhoItsFor />
      <TermsLine />
      <ClosingCta />
    </>
  );
}
