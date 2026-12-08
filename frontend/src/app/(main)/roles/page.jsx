import ProtectedRoute from "../../../ProtectedRoute";
import UserRoles from "../../../views/fyp/UserRoles";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <UserRoles />
    </ProtectedRoute>
  );
}
