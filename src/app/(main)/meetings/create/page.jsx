import ProtectedRoute from "../../../../ProtectedRoute";
import LogMeeting from "../../../../views/fyp/LogMeeting";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["supervisor"]}>
      <LogMeeting />
    </ProtectedRoute>
  );
}
