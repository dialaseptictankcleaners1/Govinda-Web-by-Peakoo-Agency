import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing septic tank cleaning, vacuum pumping, and non-hazardous sanitation services provided by Govinda Septic Tank Cleaners in Hyderabad & Telangana.",
  alternates: { canonical: "/terms-and-conditions/" },
};

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="LEGAL & SERVICE TERMS"
      title="Terms and Conditions"
      subtitle="Please review the service terms governing septic tank cleaning, high-pressure sewer jetting, and non-hazardous pumping requests with Govinda Septic Tank Cleaners."
      breadcrumbLabel="Terms & Conditions"
      lastUpdated="December 2026"
      sections={[
        {
          heading: "Acceptance of Terms",
          paragraphs: [
            "By accessing this website or booking a septic tank cleaning, sewer jetting, or non-hazardous pumping service from Govinda Septic Tank Cleaners via phone call or WhatsApp (+91 83092 21248), you agree to be bound by these Terms and Conditions.",
          ],
        },
        {
          heading: "Scope of Services (Non-Hazardous Only)",
          paragraphs: [
            "Govinda Septic Tank Cleaners provides mechanized vacuum pumping, high-pressure water jetting, drainage de-silting, and transportation strictly for non-hazardous domestic and commercial septic tank wastewater, sewage, and sludge.",
            "We do not accept, pump, or transport hazardous industrial chemicals, toxic solvents, medical/bio-hazardous waste, flammable liquids, or radioactive materials. If hazardous substances are discovered on-site, our crew reserves the right to refuse or halt service immediately.",
          ],
        },
        {
          heading: "Quotes, Pricing & Payment",
          paragraphs: [
            "All service quotes are provided upfront over phone or WhatsApp based on estimated tank capacity, Hyderabad/Secunderabad locality, road-to-tank hose distance, sludge density, and any additional jetting or de-silting equipment required.",
            "If on-site inspection reveals a materially larger tank capacity, extra tanker loads, or severe hardened blockages not disclosed during booking, our team will inform you of revised charges before proceeding. Payment is due in full upon completion of the service.",
          ],
        },
        {
          heading: "Customer Site Access & Responsibilities",
          paragraphs: [
            "The property owner or authorized representative must ensure clear vehicle parking access for the suction tanker, locate and uncover septic tank inspection lids/manholes prior to arrival (unless lid-lifting assistance was agreed), and keep children, pets, and unauthorized persons clear of the active hose and work zone.",
            "If our vehicle arrives as scheduled and cannot perform the work due to blocked access, locked premises, or missing municipal/society permissions, standard waiting or call-out charges may apply.",
          ],
        },
        {
          heading: "Cancellations & Rescheduling",
          paragraphs: [
            "You may reschedule or cancel a scheduled booking at no charge by calling +91 83092 21248 before a tanker is dispatched from our Kokapet base. Once a tanker has already been dispatched to your site, a mobilization fee may apply.",
          ],
        },
        {
          heading: "Limitation of Liability",
          paragraphs: [
            "While our crew exercises utmost care during pumping and pressure washing, Govinda Septic Tank Cleaners is not liable for pre-existing structural deterioration, collapsed masonry walls, cracked concrete covers, brittle underground pipes, or tree-root damage exposed once wastewater is removed.",
          ],
        },
        {
          heading: "Governing Law & Jurisdiction",
          paragraphs: [
            "These Terms and Conditions are governed by the laws of India. Any disputes arising from services rendered by Govinda Septic Tank Cleaners shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana.",
          ],
        },
      ]}
    />
  );
}
