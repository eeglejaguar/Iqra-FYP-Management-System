import ProtectedRoute from "../../../ProtectedRoute";
import Groups from "../../../views/fyp/Groups";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin", "supervisor"]}>
      <Groups />
    </ProtectedRoute>
  );
}
