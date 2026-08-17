

export default function PlanPreview() {
  return (

<div className="rounded-[32px] bg-[#EDF3EA] p-8">
  <h3 className="mb-6 text-4xl font-bold text-[#10352A]">
    Cook & Eat
  </h3>

  <div className="rounded-3xl bg-[#DDE8D9] p-6">
    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1F7545] text-white">
        👨‍👩‍👧
      </div>

      <div
        className={`text-4xl font-semibold`}
      >
        Family Time
      </div>
    </div>
  </div>

  <div className="mt-8 space-y-5">
    <p className="font-semibold uppercase text-[#1F5B43]">
      You're downloading
    </p>

    <p>Stuffed peppers · Sweet potato stew</p>

    <hr />

    <ul className="space-y-4">
      <li>✓ Full recipe PDF with photos</li>
      <li>✓ One combined shopping list</li>
      <li>✓ Step-by-step cooking instructions</li>
    </ul>
  </div>
</div>
  );
}