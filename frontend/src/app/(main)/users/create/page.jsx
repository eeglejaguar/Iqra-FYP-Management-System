import ProtectedRoute from "../../../../ProtectedRoute";
import CreateUser from "../../../../views/fyp/CreateUser";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <CreateUser />
    </ProtectedRoute>
  );
}
