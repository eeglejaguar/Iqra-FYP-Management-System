import ProtectedRoute from "../../../../ProtectedRoute";
import CreateGroup from "../../../../views/fyp/CreateGroup";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <CreateGroup />
    </ProtectedRoute>
  );
}
