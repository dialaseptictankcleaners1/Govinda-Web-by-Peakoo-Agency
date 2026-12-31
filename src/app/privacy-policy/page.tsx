import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Govinda Septic Tank Cleaners explaining how phone numbers and service locations shared for 24/7 septic cleaning dispatch in Hyderabad are handled.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      eyebrow="YOUR DATA & PRIVACY"
      title="Privacy Policy"
      subtitle="How Govinda Septic Tank Cleaners handles contact details you voluntarily share when calling or messaging us on +91 83092 21248."
      breadcrumbLabel="Privacy Policy"
      lastUpdated="December 2026"
      sections={[
        {
          heading: "Overview",
          paragraphs: [
            "Govinda Septic Tank Cleaners respects your privacy and handles personal information responsibly in accordance with applicable Indian data protection principles, including the Digital Personal Data Protection (DPDP) Act.",
            "This website does not require account registration, does not collect email addresses, and does not process online card payments.",
          ],
        },
        {
          heading: "Information You Voluntarily Provide",
          paragraphs: [
            "When you call or send a WhatsApp message to +91 83092 21248—including when using the Quick Dispatch Builder on our Contact page—you may voluntarily share your name, mobile number, Hyderabad/Secunderabad locality or property pin, and tank details.",
            "The Quick Dispatch Builder constructs your WhatsApp message directly in your browser without storing form entries on any external database owned by us.",
          ],
        },
        {
          heading: "How We Use Your Information",
          paragraphs: [
            "Information shared via phone or WhatsApp is used strictly to provide a service quote, coordinate tanker dispatch and driver arrival, deliver the requested septic cleaning service, and resolve any follow-up support questions.",
            "We never sell, rent, or trade your mobile number or location details to third-party marketers or lead brokers.",
          ],
        },
        {
          heading: "Browser Storage & Essential Technical Data",
          paragraphs: [
            "This website uses lightweight browser sessionStorage solely to remember whether you have already seen the brief opening logo curtain during your current browsing session. We do not deploy invasive third-party advertising trackers.",
          ],
        },
        {
          heading: "Data Retention & Deletion Requests",
          paragraphs: [
            "We retain call or WhatsApp dispatch logs only as long as reasonably necessary for service follow-up, repeat maintenance scheduling, and standard operational recordkeeping.",
            "You may request correction or deletion of your contact details from our dispatch records at any time by calling or messaging +91 83092 21248.",
          ],
        },
      ]}
    />
  );
}
