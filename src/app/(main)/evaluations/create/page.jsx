import ProtectedRoute from "../../../../ProtectedRoute";
import CreateEvaluation from "../../../../views/fyp/CreateEvaluation";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin", "supervisor"]}>
      <CreateEvaluation />
    </ProtectedRoute>
  );
}
