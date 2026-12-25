import Image from "next/image";
import photo from "@/images/abdullah.webp";

/** Abdullah's photo, unedited apart from the background. The dots gather into rings behind him. */
export function Me() {
  return (
    <div className="relative mx-auto mt-6 w-full max-w-[560px] lg:mt-0">
      <div data-shape="halo" className="absolute top-[-4%] left-1/2 aspect-square w-[104%] -translate-x-1/2" />
      <div className="relative z-[1] mx-auto aspect-[1000/1130] w-[86%] overflow-hidden [mask-image:linear-gradient(#000_78%,transparent)]">
        <Image src={photo} alt="Abdullah Sayed in a navy suit, arms crossed" className="me-rise w-full" sizes="(min-width: 1024px) 480px, 86vw" />
      </div>
    </div>
  );
}
