import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Service disclaimer for Govinda Septic Tank Cleaners covering non-hazardous waste limits, pre-existing tank condition, and Hyderabad emergency dispatch times.",
  alternates: { canonical: "/disclaimer/" },
};

export default function DisclaimerPage() {
  return (
    <LegalLayout
      eyebrow="IMPORTANT NOTICE"
      title="Disclaimer"
      subtitle="Clarifications regarding website content, emergency arrival estimates, non-hazardous waste limitations, and structural condition of underground septic systems."
      breadcrumbLabel="Disclaimer"
      lastUpdated="December 2026"
      sections={[
        {
          heading: "General Information Purpose",
          paragraphs: [
            "All information, maintenance intervals, and septic care guides published on this website by Govinda Septic Tank Cleaners are provided in good faith for general informational purposes only. Every residential, commercial, and institutional septic system varies in age, soil drainage, and occupancy load.",
          ],
        },
        {
          heading: "24/7 Emergency Arrival Estimates",
          paragraphs: [
            "Although we operate 24 hours a day, 365 days a year from our Kokapet base across Hyderabad, Secunderabad, and Telangana, estimated arrival times (ETAs) provided over phone or WhatsApp (+91 83092 21248) are approximate. Actual arrival may be affected by traffic congestion, waterlogging during monsoons, road closures, or prior active emergency dispatches.",
          ],
        },
        {
          heading: "Pre-Existing Tank & Pipeline Condition",
          paragraphs: [
            "Vacuum suction and high-pressure jetting remove accumulated liquid, grease, and sludge. In older septic tanks or corroded underground pipelines, the pressure of existing water sometimes masks hairline cracks, loose brickwork, or weakened slab covers. Govinda Septic Tank Cleaners is not responsible for pre-existing structural failures or leaks that become visible after pumping.",
          ],
        },
        {
          heading: "Strict Non-Hazardous Waste Restriction",
          paragraphs: [
            "Our services are strictly limited to domestic sewage, residential/commercial septic waste, grease traps, and stormwater silt. We assume no responsibility for undeclared hazardous, chemical, or toxic materials present inside any tank or drain line.",
          ],
        },
        {
          heading: "External Links & Third-Party Services",
          paragraphs: [
            "This website includes outbound links to WhatsApp (wa.me) for convenient customer messaging. Once you open WhatsApp or place a cellular call, your interaction is governed by the respective telecom or messaging provider's terms and privacy policies.",
          ],
        },
      ]}
    />
  );
}
