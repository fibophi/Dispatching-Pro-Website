import Link from "next/link"
import { CarrierPage, FitLink, Points, carrierMetadata } from "@/components/carrier-dispatch-page"

export const metadata = carrierMetadata(
  "/",
  "Truck Dispatch for U.S. Owner-Operators | Dispatching.Pro",
  "Independent dispatcher for U.S. dry van and reefer owner-operators. Get support finding loads, negotiating rates, and keeping paperwork organized.",
)

export default function HomePage() {
  return (
    <CarrierPage
      path="/"
      eyebrow="Independent dispatch for dry van and reefer"
      title="Truck dispatch for U.S. owner-operators"
      summary="Spend less time on the load board. Get help finding loads, talking to brokers, and keeping paperwork together. You set the lanes and decide which loads to take."
    >
      <h2 className="mb-6 text-2xl font-bold">Help from the first broker call to the signed POD</h2>
      <Points items={[
        ["Find loads that fit", "We look at your equipment, preferred lanes, pickup windows, and empty miles before bringing you an option."],
        ["Negotiate and confirm", "We discuss the rate and key terms with the broker and check the rate confirmation against what was agreed."],
        ["Keep paperwork moving", "We can help keep the rate con, delivery updates, and signed proof of delivery together for billing."],
      ]} />
      <div className="mt-9 flex flex-wrap items-center gap-5">
        <FitLink />
        <Link href="/how-it-works" className="font-semibold underline underline-offset-4">See how it works</Link>
      </div>
    </CarrierPage>
  )
}
