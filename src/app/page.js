import { BuiltForCreator } from "@/components/BuiltForCrator/BuiltForCrator";
import { RavinewStrem } from "@/components/BuiltForCrator/RavinewStrem";
import { EssentialTools } from "@/components/EssentialTools";
import PropertyPage from "@/components/PropertyPage";

import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <div>
      <PropertyPage />
      <BuiltForCreator />
      <RavinewStrem />
      <Testimonials />
      <EssentialTools />
   
    </div>
  );
}
