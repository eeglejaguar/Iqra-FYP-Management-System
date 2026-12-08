import ProtectedRoute from "../../../ProtectedRoute";
import Evaluations from "../../../views/fyp/Evaluations";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin", "supervisor"]}>
      <Evaluations />
    </ProtectedRoute>
  );
}
