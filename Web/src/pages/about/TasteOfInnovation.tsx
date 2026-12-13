import AboutBlock from "../../components/HelperBlocks/AboutBlock";

// media
import tyreeLogo from "../../assets/aboutPage/tasteOfInnovation/tyreeIcon.jpg";

// https://www.unsw.edu.au/ihealthe/study-research/taste-innovation-program

const mtrnsocPhotos = [tyreeLogo];
const mtrnsocIsVid = [false];

function TasteOfInnovation({
  isMobile,
  headerStyle,
}: {
  isMobile: boolean;
  headerStyle: string;
}) {
  return (
    <AboutBlock media={mtrnsocPhotos} isVid={mtrnsocIsVid}>
      <div
        className={
          isMobile
            ? headerStyle + " flex-col mb-2"
            : headerStyle + " items-center"
        }
      >
        <a
          className="flex items-center hover:bg-gray-200 px-2 py-1 rounded-[0.5rem]"
          href="https://www.unsw.edu.au/ihealthe/study-research/taste-innovation-program"
          target="_blank"
        >
          <img
            src={tyreeLogo}
            alt="tyreeLogo"
            className="w-[30px] aspect-square rounded-[10%]"
          />
          <h2 className="text-[1.2rem] ml-2">
            Tyree IHealthE Taste of Innovation Program
          </h2>
        </a>
        <h3 className="text-gray-500">January 2027 - Feburary 2027</h3>
      </div>
      <ul className="list-disc px-4">
        <li>Worked Full-time at the Prince Of Wales Hospital to develop ...</li>
      </ul>
    </AboutBlock>
  );
}
export default TasteOfInnovation;
