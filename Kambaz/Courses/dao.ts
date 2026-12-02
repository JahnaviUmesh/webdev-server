import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function CoursesDao() {
  const findAllCourses = () => model.find();
  const findCourseById = (courseId) => model.findById(courseId);
  const createCourse = (course) => {
    const newCourse = { ...course, _id: uuidv4() };
    return model.create(newCourse);
  };
  const deleteCourse = (courseId) => model.deleteOne({ _id: courseId });
  const updateCourse = (courseId, courseUpdates) => {
    const { _id, ...updates } = courseUpdates;
    return model.updateOne({ _id: courseId }, { $set: updates });
  };
  return { findAllCourses, findCourseById, createCourse, deleteCourse, updateCourse };
}