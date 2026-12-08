import ProtectedRoute from "../../../ProtectedRoute";
import SupervisorApprovals from "../../../views/fyp/SupervisorApprovals";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <SupervisorApprovals />
    </ProtectedRoute>
  );
}
