import { CarrierPage, FitLink, Points, carrierMetadata } from "@/components/carrier-dispatch-page"

export const metadata = carrierMetadata(
  "/why-choose-us",
  "Dispatch and Trucking Operations Experience | Dispatching.Pro",
  "Dispatching.Pro brings 14+ years of trucking and dispatch experience to independent dry van and reefer dispatch support.",
)

export default function WhyChooseUsPage() {
  return (
    <CarrierPage path="/why-choose-us" eyebrow="Trucking and dispatch experience" title="A dispatcher who understands what happens after booking" summary="Backed by 14+ years in trucking and dispatch, including reefer operations. We look at the whole load, from the empty miles before pickup to the documents you need after delivery.">
      <h2 className="mb-6 text-2xl font-bold">What to expect</h2>
      <Points items={[
        ["Practical load options", "A good rate has to work with your empty miles, appointments, equipment, and where the truck ends up."],
        ["Clear decisions", "You set the operating limits and decide which loads to accept. We agree up front on when to call and when a message is enough."],
        ["A clean paper trail", "Keep the agreed rate, appointment details, and approved extras with the paperwork so you aren’t rebuilding the load when it’s time to bill."],
      ]} />
      <div className="mt-8"><FitLink /></div>
    </CarrierPage>
  )
}
