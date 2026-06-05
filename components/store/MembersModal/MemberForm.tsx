import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Member } from "./MembersModal";

interface MemberFormProps {
  initialData?: Member | null;
  onSubmit: (data: { email: string; role: Member["role"] }) => void;
  onCancel: () => void;
  submitting: boolean;
}

export default function MemberForm({
  initialData,
  onSubmit,
  onCancel,
  submitting,
}: MemberFormProps) {
  const [email, setEmail] = useState(initialData?.email || "");
  const [role, setRole] = useState<Member["role"]>(initialData?.role || "editor");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError("");

    // Validate email
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setValidationError("Email is required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setValidationError("Please enter a valid email address");
      return;
    }

    // Validate role
    const validRoles: Member["role"][] = ["admin", "editor", "viewer"];
    if (!validRoles.includes(role)) {
      setValidationError("Please select a valid role");
      return;
    }

    await onSubmit({ email: trimmedEmail, role });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {validationError && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <p className="text-sm text-red-700">{validationError}</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Employee Email *
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="colleague@example.com"
          required
          autoComplete="off"
        />
        <p className="text-xs text-gray-500 mt-1">
          An invitation email will be sent to this address.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Role *
        </label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as Member["role"])}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="admin">Administrator - Full access</option>
          <option value="editor">Editor - Manage products & stock</option>
          <option value="viewer">Viewer - Read only</option>
        </select>
        <p className="text-xs text-gray-500 mt-1">
          <strong>Admin:</strong> Full store management + team management
          <br />
          <strong>Editor:</strong> Can manage products, promotions, and inventory
          <br />
          <strong>Viewer:</strong> Can only view data, no modifications
        </p>
      </div>

      <div className="flex items-center gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {submitting && <RefreshCw size={16} className="animate-spin" />}
          {submitting ? "Sending..." : "Send Invitation"}
        </button>
      </div>
    </form>
  );
}