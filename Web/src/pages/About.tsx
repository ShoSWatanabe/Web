import Vip from "./about/Vip";
import Ant61 from "./about/Ant61";
import Mtrnsoc from "./about/Mtrnsoc";
import Education from "./about/Education";
import TasteOfInnovation from "./about/TasteOfInnovation";

function About({ isMobile }: { isMobile: boolean }) {
  const headerStyle = "flex justify-between";
  return (
    <div className="px-[min(40px,5vw)] py-[2rem] flex flex-col items-center">
      {/* Education section */}
      <section className="w-[min(800px,90vw)] mb-5">
        <h1 className="font-bold text-gray-800 text-[2rem]">Education</h1>
        <Education isMobile={isMobile} headerStyle={headerStyle} />
      </section>

      {/* Experience section */}
      <section className="w-[min(800px,90vw)]">
        <h1 className="font-bold text-gray-800 text-[2rem]">Experience</h1>
        <TasteOfInnovation isMobile={isMobile} headerStyle={headerStyle} />
        <Vip isMobile={isMobile} headerStyle={headerStyle} />
        <Ant61 isMobile={isMobile} headerStyle={headerStyle} />
        <Mtrnsoc isMobile={isMobile} headerStyle={headerStyle} />
      </section>
    </div>
  );
}
export default About;
