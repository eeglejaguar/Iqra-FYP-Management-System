import ProtectedRoute from "../../../ProtectedRoute";
import Sessions from "../../../views/fyp/Sessions";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <Sessions />
    </ProtectedRoute>
  );
}
