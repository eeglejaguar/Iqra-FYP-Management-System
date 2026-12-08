import ProtectedRoute from "../../../ProtectedRoute";
import Results from "../../../views/fyp/Results";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <Results />
    </ProtectedRoute>
  );
}
