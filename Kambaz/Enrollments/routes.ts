import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
  const resolveUserId = (req, userId) => {
    if (userId !== "current") return userId;
    const currentUser = req.session["currentUser"];
    return currentUser ? currentUser._id : null;
  };
  const enrollUserInCourse = async (req, res) => {
    const userId = resolveUserId(req, req.params.userId);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    await dao.enrollUserInCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  const unenrollUserFromCourse = async (req, res) => {
    const userId = resolveUserId(req, req.params.userId);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    await dao.unenrollUserFromCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  const findUsersForCourse = async (req, res) => {
    res.json(await dao.findUsersForCourse(req.params.courseId));
  };
  app.post("/api/users/:userId/courses/:courseId", enrollUserInCourse);
  app.delete("/api/users/:userId/courses/:courseId", unenrollUserFromCourse);
  app.get("/api/courses/:courseId/users", findUsersForCourse);
}