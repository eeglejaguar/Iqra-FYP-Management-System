import ProtectedRoute from "../../../ProtectedRoute";
import Outbox from "../../../views/fyp/Outbox";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin", "supervisor", "student"]}>
      <Outbox />
    </ProtectedRoute>
  );
}
