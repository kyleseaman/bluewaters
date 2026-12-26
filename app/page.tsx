import { Spotlight } from "./spotlight/Spotlight";
import "./spotlight/spotlight.css";
import { faqSchema, lodgingSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Spotlight />
    </>
  );
}
