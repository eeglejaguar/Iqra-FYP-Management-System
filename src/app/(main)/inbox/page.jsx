import ProtectedRoute from "../../../ProtectedRoute";
import Inbox from "../../../views/fyp/Inbox";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin", "supervisor", "student"]}>
      <Inbox />
    </ProtectedRoute>
  );
}
