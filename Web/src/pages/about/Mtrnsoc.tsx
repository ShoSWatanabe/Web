import AboutBlock from "../../components/HelperBlocks/AboutBlock";

// MtrnSoc media
import mtrnlogo from "../../assets/aboutPage/mtrnsoc/mtrnlogo.jpg";
import mtrnPic1 from "../../assets/aboutPage/mtrnsoc/mtrnPic1.jpg";
import mtrnPic2 from "../../assets/aboutPage/mtrnsoc/mtrnPic2.jpg";
import mtrnPic3 from "../../assets/aboutPage/mtrnsoc/mtrnPic3.jpg";
import mtrnPic4 from "../../assets/aboutPage/mtrnsoc/mtrnPic4.jpg";
import mtrnPic5 from "../../assets/aboutPage/mtrnsoc/mtrnPic5.jpg";
import mtrnPic6 from "../../assets/aboutPage/mtrnsoc/mtrnPic6.jpg";

const mtrnsocPhotos = [
  mtrnPic1,
  mtrnPic2,
  mtrnPic3,
  mtrnPic4,
  mtrnPic5,
  mtrnPic6,
];
const mtrnsocIsVid = [false, false, false, false, false, false];

function Mtrnsoc({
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
          href="https://www.ramsocunsw.org/"
          target="_blank"
        >
          <img
            src={mtrnlogo}
            alt="mtrnlogo"
            className="w-[30px] aspect-square rounded-[10%]"
          />
          <h2 className="text-[1.2rem] ml-2">UNSW MtrnSoc/RamSoc Subcom</h2>
        </a>
        <h3 className="text-gray-500">February 2024 - November 2024</h3>
      </div>
      <p className="mb-1 ml-3">
        I participated in various events organised by the society listed below.
      </p>
      <ul className="list-disc px-4 mb-5">
        <li>
          <u>Sumobots event:</u> Participated to help run a 8 week long event to
          build the best sumobot which had 150+ participants, 31 teams. Got to
          peer mentor 2 groups where one of the groups came 1st place.
        </li>
        <li>
          <u>Buildathon event:</u> Participated to help run a 6 week long event
          to address one of the SDG problems, had 170+ participants, 29 teams
          and $1500 in prizes. Presented the introduction of the event, rules
          and laser cutting procedures and helped set up and run the showcase
          event.
        </li>
        <li>
          <u>Ottobot workshops:</u> Taught groups of highschool students on how
          to make the bot, connect the arduino components together and code the
          design.
        </li>
      </ul>
    </AboutBlock>
  );
}
export default Mtrnsoc;
