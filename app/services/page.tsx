import { CarrierPage, FitLink, Points, carrierMetadata } from "@/components/carrier-dispatch-page"

export const metadata = carrierMetadata(
  "/services",
  "Dry Van and Reefer Dispatch Services | Dispatching.Pro",
  "Carrier-side dispatch support for U.S. owner-operators: load search, rate negotiation, appointments, and paperwork handoff.",
)

export default function ServicesPage() {
  return (
    <CarrierPage path="/services" eyebrow="Carrier-side services" title="Dispatch that fits the way you run" summary="For dry van and reefer owner-operators who want a dispatcher to take on the calls and paperwork while they stay in control of their truck.">
      <h2 className="mb-6 text-2xl font-bold">What dispatch can cover</h2>
      <Points items={[
        ["Before booking", "Search for suitable broker loads, check deadhead and appointment windows, and bring you the options that fit your plan."],
        ["On the load", "Confirm the rate and dispatch details, help coordinate appointments and broker updates, and flag problems that need your decision."],
        ["After delivery", "Help organize the signed POD and any approved revisions so the billing handoff is clear."],
      ]} />
      <p className="mb-5 mt-8 max-w-2xl leading-relaxed text-slate-700">We agree in advance on scope, availability, and fees. Dispatch support is for the carrier; this is not a shipper freight brokerage offer.</p>
      <FitLink />
    </CarrierPage>
  )
}
