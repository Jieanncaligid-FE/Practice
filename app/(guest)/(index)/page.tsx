import { Button } from "@/components/ui/button";
import { AspectRatioPortrait } from "@/components/ui/profilepic";

export default function HomePage() {
  return (
    <div className="p-10 space-y-4">
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance text-left">
       Hi,I'm Jie-ann D. Caligid!</h1>
      <p className="leading-7 [&:not(:first-child)]:mt-6> ">I’m a developer & artist — I code, I draw, and I create things that make people feel something. </p>
      <div className="flex justify-end p-6">
          <AspectRatioPortrait />
      </div>
      {/* Button */ }
    <Button>Button Here</Button>
    </div >
  )
}
