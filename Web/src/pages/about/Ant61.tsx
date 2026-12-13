import AboutBlock from "../../components/HelperBlocks/AboutBlock";

// Ant61 media
import antLogo from "../../assets/aboutPage/ant61/antlogo.jpg";
import groupIAC from "../../assets/aboutPage/ant61/antPic1.jpg";
import groupPhoto1 from "../../assets/aboutPage/ant61/antPic2.jpg";
import beaconName from "../../assets/aboutPage/ant61/antPic3.jpg";
import groupPhoto2 from "../../assets/aboutPage/ant61/antPic4.jpg";
import beacon from "../../assets/aboutPage/ant61/antPic5.jpg";
import beaconVib from "../../assets/aboutPage/ant61/antPic6.jpg";

const ant61Photos = [
  groupPhoto1,
  beaconVib,
  groupIAC,
  beacon,
  groupPhoto2,
  beaconName,
];
const ant61IsVid = [false, false, false, false, false, false];

function Ant61({
  isMobile,
  headerStyle,
}: {
  isMobile: boolean;
  headerStyle: string;
}) {
  return (
    <AboutBlock media={ant61Photos} isVid={ant61IsVid}>
      <div
        className={
          isMobile
            ? headerStyle + " flex-col mb-2"
            : headerStyle + " items-center"
        }
      >
        <a
          className="flex items-center hover:bg-gray-200 px-2 py-1 rounded-[0.5rem]"
          href="https://www.ant61.com/"
          target="_blank"
        >
          <img
            src={antLogo}
            alt="antLogo"
            className="w-[30px] aspect-square rounded-[10%]"
          />
          <h2 className="text-[1.2rem] ml-2">ANT61 - Mechanical Intern</h2>
        </a>
        <h3 className="text-gray-500">February 2025 - September 2025</h3>
      </div>
      <ul className="list-disc px-4">
        <li>
          Designed testing boxes for electrical components to be put on the
          beacon/product using 3D printers.
        </li>
        <li>
          Researched and planned the potting procedure to insulate the
          electrical components inside the beacon and experimented with the
          potting ratio, curing temperatures and vacuum pumping.
        </li>
        <li>
          Designed a new chassis for the beacon to comply with PC104 cubesat
          standards using CAD
        </li>
        <li>
          Designed potting plugs to stop leakages from the beacon from
          electrical connectors using CAD and made engineering drawings to be
          manufactured in PTFE
        </li>
      </ul>
    </AboutBlock>
  );
}

export default Ant61;
