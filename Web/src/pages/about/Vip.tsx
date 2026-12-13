import AboutBlock from "../../components/HelperBlocks/AboutBlock";

// vip media
import vipLogo from "../../assets/aboutPage/vip/vipLogo.png";
import vid1 from "../../assets/aboutPage/vip/vid1.mp4";
import vid2 from "../../assets/aboutPage/vip/vid2.mp4";
import vid3 from "../../assets/aboutPage/vip/VIPRobotArm.mp4";
import vipImg1 from "../../assets/aboutPage/vip/vipTeamImg.jpg";
import vipEduFest from "../../assets/aboutPage/vip/EduFest.jpeg";
import vipDoorOpen from "../../assets/aboutPage/vip/doorOpen.mp4";

const vipVid = [vid1, vid2, vid3, vipImg1, vipEduFest, vipDoorOpen];
const vipIsVid = [true, true, true, false, false, true];

function Vip({
  isMobile,
  headerStyle,
}: {
  isMobile: boolean;
  headerStyle: string;
}) {
  return (
    <AboutBlock media={vipVid} isVid={vipIsVid}>
      <div
        className={
          isMobile
            ? headerStyle + " flex-col mb-2"
            : headerStyle + " items-center"
        }
      >
        <a
          className="flex items-center hover:bg-gray-200 px-2 py-1 rounded-[0.5rem]"
          href="https://unswrobocuprescue.vercel.app/"
          target="_blank"
        >
          <img
            src={vipLogo}
            alt="vipLogo"
            className="w-[30px] aspect-square rounded-[10%]"
          />
          <h2 className="text-[1.2rem] ml-2">UNSW - Robots@Rescue</h2>
        </a>
        <h3 className="text-gray-500">February 2026 - December 2026</h3>
      </div>
      <ul className="list-disc px-4">
        <li>
          Used ROS2 inside of Linux to control a robotic dog, Unitree go2.
        </li>
        <li>Documented the setup guide of ROS2 using WSL on windows.</li>
        <li>
          Worked with the Unitree D1 Arm, applying forward and inverse
          kinematics.
        </li>
        <li>
          By mounting the RealSence camera on the the D1 arm, we worked as a
          group to detect door handles and open them.
        </li>
      </ul>
    </AboutBlock>
  );
}

export default Vip;
