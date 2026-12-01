import ProtectedRoute from "../../../ProtectedRoute";
import Submissions from "../../../views/fyp/Submissions";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin", "supervisor"]}>
      <Submissions />
    </ProtectedRoute>
  );
}
