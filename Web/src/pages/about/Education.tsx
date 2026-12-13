// UNSW media
import unswLogo from "../../assets/aboutPage/unsw/unswlogo.png";

// KHS media
import khsLogo from "../../assets/aboutPage/khs/khsLogo.png";

function Education({
  isMobile,
  headerStyle,
}: {
  isMobile: boolean;
  headerStyle: string;
}) {
  return (
    <>
      <h1 className="font-bold text-gray-800 text-[2rem]">Education</h1>
      <div className="px-4 py-2">
        <div
          className={
            isMobile
              ? headerStyle + " flex-col mb-2"
              : headerStyle + " items-center"
          }
        >
          <a
            className="flex items-center hover:bg-gray-200 px-2 py-1 rounded-[0.5rem]"
            href="https://www.unsw.edu.au/"
            target="_blank"
          >
            <img
              src={unswLogo}
              alt="unswLogo"
              className="w-[30px] aspect-square rounded-[10%]"
            />

            <h2 className="text-[1.2rem] ml-2">UNSW</h2>
          </a>
          <h3 className="text-gray-500">2023 - Current</h3>
        </div>
        <ul className="list-disc px-4">
          <li>
            Bachelor of Engineering (Mechatronics) Bachelor of Science (Computer
            Science)
          </li>
          <li>WAM: 85+ (High Distinction)</li>
          <li>
            <a
              href="https://www.unsw.edu.au/engineering/student-life/prizes-awards/deans-honours-list-deans-award-recipients-archive"
              target="_blank"
              className="hover:underline"
            >
              Dean's list for 2024 & 2025
            </a>
          </li>
        </ul>
      </div>
      <div className="px-4 py-2">
        <div
          className={
            isMobile
              ? headerStyle + " flex-col mb-2"
              : headerStyle + " items-center"
          }
        >
          <a
            className="flex items-center hover:bg-gray-200 px-2 py-1 rounded-[0.5rem]"
            href="https://killara-h.schools.nsw.gov.au/"
            target="_blank"
          >
            <img
              src={khsLogo}
              alt="khsLogo"
              className="w-[30px] aspect-square rounded-[10%]"
            />

            <h2 className="text-[1.2rem] ml-2">Killara High School</h2>
          </a>
          <h3 className="text-gray-500">2017 - 2022</h3>
        </div>
        <ul className="list-disc px-4">
          <li>Band 6: Math Adv, Math Ext1, Physics, Engineering Studies</li>
          <li>First in course: Engineering Studies (2022)</li>
          <li>ATAR: 94.80</li>
        </ul>
      </div>
    </>
  );
}
export default Education;
