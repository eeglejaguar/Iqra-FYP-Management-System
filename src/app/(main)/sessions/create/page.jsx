import ProtectedRoute from "../../../../ProtectedRoute";
import CreateSession from "../../../../views/fyp/CreateSession";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <CreateSession />
    </ProtectedRoute>
  );
}
