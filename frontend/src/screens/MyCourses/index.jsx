import Responsive from "@/components/layout/Responsive";
import MyCoursesMobile from "./Mobile";
import MyCoursesDesktop from "./Desktop";

export default function MyCourses() {
  return <Responsive mobile={<MyCoursesMobile />} desktop={<MyCoursesDesktop />} />;
}
