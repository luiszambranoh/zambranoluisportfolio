import Image from "next/image";

export default function Home() {
  return (
    <main className="flex justify-center flex-col items-center w-[60vw]">
      <section id="presentation" className="flex gap-8 items-center flex-col md:flex-row">
        
        <div id="presentation-description" className="w-[70%]">
          <h1 className="text-header text-7xl">Luis Zambrano</h1>
          <h2>Software Developer</h2>
          <p className="text-text">I build web solutions that solve real-world problems. My projects are more than just code; they’re tangible answers to specific challenges. My experience is best understood through the results I’ve delivered.</p>
        </div>
        <div id="my-photo" className="w-[30%] h-[100%] ">
          {/* <Image src={'/luis'} alt="My photo"></Image> */}
          <div className="bg-black rounded-full w-[100% ] h-[100%]">.</div>
        </div>
      </section>
      <section id="experience">
        <h1 className="text-header">Experience</h1>
      </section>
    </main>
  );
}
