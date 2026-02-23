import { ContactButton } from "@/components/molecules";

export function HeroSection() {
  return (
    <section className="w-full" aria-labelledby="hero-heading">
      <div className="mx-auto max-w-[900px] flex flex-col gap-4 md:gap-4 lg:gap-5">
        <h1
          id="hero-heading"
          className="font-semibold text-[32px] leading-[1.25] tracking-[-0.64px] text-text-primary md:text-[32px] lg:text-[48px] lg:tracking-[-0.96px]"
        >
          Hi, I am Sophie
        </h1>

        <h2 className="font-semibold text-[24px] leading-[1.429] text-text-primary md:text-[28px] lg:text-[36px]">
          A Product Designer and A Framer Expert
        </h2>

        <div className="text-[16px] leading-[1.429] text-text-primary md:text-[20px] lg:text-[24px]">
          <p className="mb-0">
            I design clear, intuitive digital products powered by emerging
            technology.
          </p>
          <p>
            I turn ideas into experiences people enjoy using and that drive real
            business results. I design{" "}
            <span className="font-medium underline underline-offset-2">
              web and mobile apps
            </span>
            , build high-quality{" "}
            <span className="font-medium underline underline-offset-2">
              Framer websites
            </span>
            , and create scalable{" "}
            <span className="font-medium underline underline-offset-2">
              design systems
            </span>{" "}
            that keep products consistent as they grow.
          </p>
        </div>

        <div>
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
