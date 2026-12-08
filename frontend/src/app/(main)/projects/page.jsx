import ProtectedRoute from "../../../ProtectedRoute";
import Projects from "../../../views/fyp/Projects";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin", "supervisor"]}>
      <Projects />
    </ProtectedRoute>
  );
}
