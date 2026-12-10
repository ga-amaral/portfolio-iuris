import { LightWaves } from "@/components/light-waves";

/** Fundo navy com brilhos e ondas de luz azuis sutis, no clima do hero da home. */
export function BlogBackground({ idPrefix }: { idPrefix: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-48 right-[-12%] h-[620px] w-[620px] rounded-full bg-[#1d4ed8]/22 blur-[130px]" />
      <div className="absolute top-[520px] -left-56 h-[460px] w-[460px] rounded-full bg-[#1d4ed8]/10 blur-[130px]" />
      <LightWaves className="top-[120px] h-[420px] opacity-35 lg:top-[80px] lg:h-[520px]" speed="55s" idPrefix={`${idPrefix}top-`} />
    </div>
  );
}
