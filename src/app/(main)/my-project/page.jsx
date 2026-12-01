import ProtectedRoute from "../../../ProtectedRoute";
import MyProject from "../../../views/fyp/MyProject";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <MyProject />
    </ProtectedRoute>
  );
}
