import ProtectedRoute from "../../../ProtectedRoute";
import Meetings from "../../../views/fyp/Meetings";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["supervisor", "student"]}>
      <Meetings />
    </ProtectedRoute>
  );
}
