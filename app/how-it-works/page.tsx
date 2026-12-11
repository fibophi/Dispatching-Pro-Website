import { CarrierPage, FitLink, Points, carrierMetadata } from "@/components/carrier-dispatch-page"

export const metadata = carrierMetadata(
  "/how-it-works",
  "How Owner-Operator Dispatch Works | Dispatching.Pro",
  "Share your truck and lanes, agree on dispatch scope and how loads are approved, and stay in control of which loads you accept.",
)

export default function HowItWorksPage() {
  return (
    <CarrierPage path="/how-it-works" eyebrow="Getting started" title="From first conversation to first dispatch" summary="Start by sharing what you run and what you want off your plate. We’ll discuss whether it’s a good fit before you commit.">
      <h2 className="mb-6 text-2xl font-bold">Three steps</h2>
      <Points items={[
        ["1. Tell us how you run", "Share your equipment, home base, preferred lanes, and any scheduling limits or freight you avoid."],
        ["2. Agree on the handoff", "Before dispatching starts, agree on scope, hours, fees, who approves loads and what paperwork stays with you."],
        ["3. Review load options", "You decide what to take. We handle the agreed broker communication and keep the paperwork organized."],
      ]} />
      <div className="mt-8"><FitLink /></div>
    </CarrierPage>
  )
}
