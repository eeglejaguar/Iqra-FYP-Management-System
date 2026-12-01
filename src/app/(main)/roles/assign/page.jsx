import ProtectedRoute from "../../../../ProtectedRoute";
import AssignRole from "../../../../views/fyp/AssignRole";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AssignRole />
    </ProtectedRoute>
  );
}
