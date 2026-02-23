import type { ProjectVariant } from "@/lib/data";

function PhoneScreen({
  type,
}: {
  type: "health-left" | "health-center" | "health-right" | "frentec-left" | "frentec-right";
}) {
  switch (type) {
    case "health-center":
      return (
        <div className="h-full rounded-[18px] bg-[#f7f7f7] p-2">
          <div className="mx-auto mb-3 h-1.5 w-8 rounded-full bg-[#111111]" />
          <div className="mb-2 h-2 w-16 rounded bg-[#d8d8d8]" />
          <div className="mb-1 h-2.5 w-20 rounded bg-[#cfcfcf]" />
          <div className="mb-3 h-1.5 w-14 rounded bg-[#e2e2e2]" />
          <div className="relative mb-3 h-20 overflow-hidden rounded-2xl bg-[#efe4bc]">
            <div className="absolute inset-x-0 top-4 h-3 rounded-full bg-[#b5c5ff]" />
            <div className="absolute left-1/2 top-6 h-8 w-8 -translate-x-1/2 rounded-full bg-[#f7f4e8]" />
            <div className="absolute left-[38%] top-12 h-2.5 w-2.5 rounded-full bg-[#474747]" />
            <div className="absolute left-[56%] top-12 h-2.5 w-2.5 rounded-full bg-[#474747]" />
            <div className="absolute left-1/2 top-[60px] h-1.5 w-4 -translate-x-1/2 rounded-full bg-[#a97f5c]" />
          </div>
          <div className="mt-auto flex items-center justify-between rounded-full bg-[#111111] px-3 py-2 text-[8px] text-white">
            <span>Get started</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-black">
              &rarr;
            </span>
          </div>
        </div>
      );
    case "health-left":
    case "health-right":
      return (
        <div className="h-full rounded-[16px] bg-white p-1.5">
          <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-[#151515]" />
          <div className="mb-2 h-2 w-14 rounded bg-[#d7d7d7]" />
          <div className="mb-2 h-10 rounded-xl bg-[#aebfff]" />
          <div className="space-y-1">
            <div className="h-2 rounded bg-[#ececec]" />
            <div className="h-2 rounded bg-[#f1f1f1]" />
            <div className="h-2 rounded bg-[#ededed]" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1">
            <div className="h-6 rounded bg-[#eef0f8]" />
            <div className="h-6 rounded bg-[#eef0f8]" />
          </div>
          <div className="mt-2 h-8 rounded-lg bg-[#f2f2f2]" />
          <div className="mt-auto grid grid-cols-3 gap-1 pt-2">
            <div className="h-3 rounded-full bg-[#4f6fff]" />
            <div className="h-3 rounded-full bg-[#dedede]" />
            <div className="h-3 rounded-full bg-[#dedede]" />
          </div>
        </div>
      );
    case "frentec-left":
      return (
        <div className="h-full rounded-[18px] bg-[linear-gradient(180deg,#1a2338,#0f172a)] p-2 text-white">
          <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-white/85" />
          <div className="mb-2 h-2 w-10 rounded bg-white/20" />
          <div className="mb-3 h-8 rounded-xl bg-white/[0.08] p-2">
            <div className="h-2 w-12 rounded bg-white/25" />
            <div className="mt-2 h-3 w-16 rounded bg-white/70" />
          </div>
          <div className="mb-2 grid grid-cols-2 gap-1.5">
            <div className="h-8 rounded-lg bg-white/[0.08]" />
            <div className="h-8 rounded-lg bg-white/[0.08]" />
          </div>
          <div className="mb-2 h-10 rounded-lg bg-white/[0.08]" />
          <div className="h-12 rounded-lg bg-white/[0.08] p-1.5">
            <div className="flex h-full items-end gap-1">
              {[6, 10, 8, 12, 9].map((h, i) => (
                <div key={`bar-${h}-${i}`} className="w-full rounded-sm bg-[#89a0ff]" style={{ height: `${h}px` }} />
              ))}
            </div>
          </div>
        </div>
      );
    case "frentec-right":
      return (
        <div className="h-full rounded-[18px] bg-[linear-gradient(180deg,#131b31,#090f1d)] p-2 text-white">
          <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-white/85" />
          <div className="mb-2 flex items-center justify-between">
            <div className="h-2 w-8 rounded bg-white/15" />
            <div className="h-2 w-10 rounded bg-white/15" />
          </div>
          <div className="mb-2 h-8 rounded-lg bg-white/[0.06] p-1.5">
            <div className="h-2 w-12 rounded bg-white/20" />
            <div className="mt-1.5 h-3 w-14 rounded bg-white/75" />
          </div>
          <div className="mb-2 h-16 rounded-lg bg-white/[0.06] p-1.5">
            <div className="flex h-full items-end gap-0.5">
              {[18, 6, 14, 8, 20, 10, 22, 16].map((h, i) => (
                <div
                  key={`chart-${h}-${i}`}
                  className={`w-full rounded-sm ${i % 2 === 0 ? "bg-[#d16dff]" : "bg-[#8ea3ff]"}`}
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
          </div>
          <div className="h-10 rounded-lg bg-white/[0.06] p-1.5">
            <div className="space-y-1">
              <div className="h-1.5 w-16 rounded bg-white/15" />
              <div className="h-1.5 w-12 rounded bg-white/15" />
              <div className="h-1.5 w-14 rounded bg-white/15" />
            </div>
          </div>
        </div>
      );
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

export function ProjectPreview({ variant }: { variant: ProjectVariant }) {
  switch (variant) {
    case "space":
      return (
        <div className="absolute inset-0 overflow-hidden rounded-[14px] bg-[radial-gradient(circle_at_25%_30%,#556b1c_0%,#2e380f_28%,#131313_60%,#090909_100%)]">
          <div className="absolute inset-[10px] rounded-2xl border border-white/65 bg-[#101114] p-2 shadow-[0_0_0_2px_rgba(255,255,255,0.08)]">
            <div className="mb-2 flex h-5 items-center justify-between rounded-md bg-[#f7f7f7] px-2">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d8d8d8]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#d8d8d8]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#d8d8d8]" />
              </div>
              <div className="h-2 w-20 rounded bg-[#ebebeb]" />
              <div className="h-2 w-8 rounded bg-[#ededed]" />
            </div>
            <div className="grid h-[calc(100%-28px)] grid-cols-[56px_1fr] gap-2">
              <div className="rounded-lg bg-[#f4f4f4] p-1.5">
                <div className="space-y-1">
                  {[20, 18, 22, 14, 16, 19].map((w, i) => (
                    <div key={`side-${w}-${i}`} className="h-2 rounded bg-[#e6e6e6]" style={{ width: `${w}px` }} />
                  ))}
                </div>
                <div className="mt-2 h-10 rounded bg-[#ededed]" />
              </div>
              <div className="grid grid-rows-[34px_1fr_46px] gap-2">
                <div className="grid grid-cols-4 gap-1.5">
                  <div className="rounded-md bg-[#d8f056]" />
                  <div className="rounded-md bg-[#1e1f23]" />
                  <div className="rounded-md bg-[#16171a]" />
                  <div className="rounded-md bg-[#1c1d21]" />
                </div>
                <div className="grid grid-cols-[1.15fr_0.85fr] gap-2">
                  <div className="rounded-md bg-white p-2">
                    <div className="h-16 rounded bg-[linear-gradient(135deg,#8b7d68,#d4d0c7_55%,#7d8991)]" />
                    <div className="mt-2 grid grid-cols-3 gap-1">
                      <div className="h-6 rounded bg-[#f1f1f1]" />
                      <div className="h-6 rounded bg-[#f3f3f3]" />
                      <div className="h-6 rounded bg-[#f0f0f0]" />
                    </div>
                  </div>
                  <div className="rounded-md bg-white p-2">
                    <div className="mb-2 h-2.5 w-14 rounded bg-[#eaeaea]" />
                    <div className="space-y-1.5">
                      <div className="h-2 rounded bg-[#f0f0f0]" />
                      <div className="h-2 rounded bg-[#ececec]" />
                      <div className="h-2 rounded bg-[#e9e9e9]" />
                    </div>
                    <div className="mt-2 h-8 rounded bg-[#f4f4f4]" />
                  </div>
                </div>
                <div className="rounded-md bg-white p-2">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="h-2.5 w-16 rounded bg-[#ececec]" />
                    <div className="h-3 w-8 rounded bg-[#0a0a0a]" />
                  </div>
                  <div className="h-7 rounded bg-[linear-gradient(90deg,#d7ecff,#d4f4ff,#e6f7ff)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "healthcare":
      return (
        <div className="absolute inset-0 overflow-hidden rounded-[14px] bg-[#f2f2f4]">
          <div className="absolute left-[12%] top-[12%] h-[68%] w-[20%] -rotate-12 rounded-[20px] border-2 border-[#1e1e1e] bg-white shadow-sm">
            <PhoneScreen type="health-left" />
          </div>
          <div className="absolute left-1/2 top-[5%] h-[78%] w-[24%] -translate-x-1/2 rounded-[22px] border-2 border-[#1e1e1e] bg-white shadow-md">
            <PhoneScreen type="health-center" />
          </div>
          <div className="absolute right-[9%] top-[12%] h-[68%] w-[20%] rotate-[11deg] rounded-[20px] border-2 border-[#1e1e1e] bg-white shadow-sm">
            <PhoneScreen type="health-right" />
          </div>
        </div>
      );

    case "frentec":
      return (
        <div className="absolute inset-0 overflow-hidden rounded-[14px] bg-[#475068]">
          <div className="absolute left-[8%] top-[6%] h-[86%] w-[34%] -rotate-[18deg] rounded-[24px] border border-white/20 bg-[#111828] p-2 shadow-lg">
            <PhoneScreen type="frentec-left" />
          </div>
          <div className="absolute right-[10%] top-[7%] h-[86%] w-[34%] rotate-[11deg] rounded-[24px] border border-white/20 bg-[#0d1425] p-2 shadow-lg">
            <PhoneScreen type="frentec-right" />
          </div>
        </div>
      );

    case "ropero":
      return (
        <div className="absolute inset-0 overflow-hidden rounded-[14px] bg-[#d7d1c6]">
          <div className="grid h-full grid-cols-[1.05fr_0.95fr]">
            <div className="border-r border-[#6c655d] bg-[#fbf7ef] p-3">
              <div className="mb-2 flex items-center justify-center gap-1 text-[8px] uppercase tracking-[0.16em] text-[#7d7165]">
                <span>Clothes</span>
                <span>Home</span>
                <span>Sale</span>
              </div>
              <div className="mb-1 flex h-16 items-start justify-center gap-2">
                <div className="h-14 w-10 rounded bg-[linear-gradient(180deg,#b62d21,#8b2218)]" />
                <div className="h-10 w-7 rounded bg-[linear-gradient(180deg,#2b2a2a,#4b4b4b)]" />
                <div className="h-12 w-8 rounded bg-[linear-gradient(180deg,#e8a642,#c77f2b)]" />
                <div className="h-14 w-10 rounded bg-[linear-gradient(180deg,#9b8a52,#7d6d38)]" />
              </div>
              <div className="mb-2 text-center font-serif text-[34px] leading-none tracking-tight text-[#a4531f]">
                ROPERO
              </div>
              <div className="mx-auto mb-3 h-2 w-16 rounded-full bg-[#1b1b1b]" />
              <div className="mb-2 grid h-16 grid-cols-2 gap-2">
                <div className="rounded border border-[#c9bea8] bg-[linear-gradient(180deg,#dbc9aa,#b8966c)]" />
                <div className="rounded border border-[#c9bea8] bg-[linear-gradient(180deg,#dcc8a7,#b59062)]" />
              </div>
              <div className="text-[10px] leading-3 text-[#b06738]">
                CURATED. CONSCIOUS.
                <br />
                EFFORTLESS.
              </div>
            </div>
            <div className="bg-[#efeae0] p-2.5">
              <div className="mb-2 grid h-14 grid-cols-3 gap-1.5">
                <div className="rounded bg-[linear-gradient(180deg,#bb7b57,#9a5f40)]" />
                <div className="rounded bg-[linear-gradient(180deg,#d8d0c4,#b1aa9e)]" />
                <div className="rounded bg-[linear-gradient(180deg,#27313f,#111827)]" />
              </div>
              <div className="mb-2 grid grid-cols-4 gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <div key={`rop-top-${i}`} className="h-6 rounded bg-[#d7c4a5]" />
                ))}
              </div>
              <div className="mb-2 grid grid-cols-[0.9fr_1.1fr] gap-2">
                <div className="h-14 rounded bg-[#c99a52]" />
                <div className="h-14 rounded bg-[#f5efe7] p-1.5">
                  <div className="mb-1 h-1.5 w-16 rounded bg-[#b07b50]" />
                  <div className="h-1.5 w-12 rounded bg-[#bb8b5d]" />
                </div>
              </div>
              <div className="mt-auto grid h-6 grid-cols-5 gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={`rop-bot-${i}`} className="rounded bg-[#cdb292]" />
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    default: {
      const _exhaustive: never = variant;
      return _exhaustive;
    }
  }
}
