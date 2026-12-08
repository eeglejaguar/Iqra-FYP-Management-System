import ProtectedRoute from "../../../ProtectedRoute";
import Proposals from "../../../views/fyp/Proposals";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin", "supervisor", "student"]}>
      <Proposals />
    </ProtectedRoute>
  );
}
