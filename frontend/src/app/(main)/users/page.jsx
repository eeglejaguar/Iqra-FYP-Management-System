import ProtectedRoute from "../../../ProtectedRoute";
import Users from "../../../views/fyp/Users";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <Users />
    </ProtectedRoute>
  );
}
