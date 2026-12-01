import "../../App.css";

const CourseComponent = ({ title }: any) => {
  function findCourseCode(title: string) {
    return `${title}1234`;
  }
  const courseTitle = `${title} (${findCourseCode(title)})`;

  return <div className="course">{courseTitle}</div>;
};

export default CourseComponent;
