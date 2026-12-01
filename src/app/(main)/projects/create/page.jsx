import ProtectedRoute from "../../../../ProtectedRoute";
import CreateProject from "../../../../views/fyp/CreateProject";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <CreateProject />
    </ProtectedRoute>
  );
}
