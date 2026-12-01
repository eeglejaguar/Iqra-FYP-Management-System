import ProtectedRoute from "../../../ProtectedRoute";
import Milestones from "../../../views/fyp/Milestones";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <Milestones />
    </ProtectedRoute>
  );
}
