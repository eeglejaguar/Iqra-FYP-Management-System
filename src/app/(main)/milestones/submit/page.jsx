import ProtectedRoute from "../../../../ProtectedRoute";
import SubmitMilestone from "../../../../views/fyp/SubmitMilestone";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <SubmitMilestone />
    </ProtectedRoute>
  );
}
