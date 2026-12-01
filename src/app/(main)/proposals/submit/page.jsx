import ProtectedRoute from "../../../../ProtectedRoute";
import SubmitProposal from "../../../../views/fyp/SubmitProposal";

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <SubmitProposal />
    </ProtectedRoute>
  );
}
