import { CarrierPage, carrierEmail, carrierMetadata, fitEmail } from "@/components/carrier-dispatch-page"

export const metadata = carrierMetadata(
  "/contact",
  "Discuss Dispatch for Your Truck | Dispatching.Pro",
  "Tell Dispatching.Pro about your equipment, home base, lanes, and where you need independent dispatch support.",
)

export default function ContactPage() {
  return (
    <CarrierPage path="/contact" eyebrow="Dispatch inquiry" title="Tell us about your truck" summary="Share a few basics so we can discuss whether we’re a good fit. No carrier packet or documents needed for the first conversation." showHeroAction={false}>
      <div className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold">Include these details</h2>
        <ul className="mb-6 mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>Equipment type and number of trucks</li>
          <li>Home base and preferred lanes</li>
          <li>Whether you have active operating authority (no number needed)</li>
          <li>Where you want help, such as finding loads, booking, or paperwork</li>
        </ul>
        <a href={fitEmail} className="inline-flex w-full justify-center rounded-lg bg-amber-300 px-5 py-3 font-bold text-slate-950 hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-950 sm:w-auto">
          Open a dispatch inquiry email
        </a>
        <p className="mt-4 break-words text-sm text-slate-700">Prefer to write it yourself? Email <a href={`mailto:${carrierEmail}`} className="font-semibold underline underline-offset-4">{carrierEmail}</a> or call <a href="tel:+16472267442" className="whitespace-nowrap font-semibold underline underline-offset-4">(647) 226-7442</a>.</p>
      </div>
    </CarrierPage>
  )
}
