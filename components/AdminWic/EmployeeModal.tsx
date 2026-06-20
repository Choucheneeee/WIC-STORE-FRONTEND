"use client";
import { Phone, Briefcase, Store, CheckCircle, XCircle, User } from "lucide-react";
import DetailModal, { ModalField } from "./DetailModal";

export interface EmployeeModalData {
  id: number;
  nom: string;
  prenom: string;
  position: string | null;
  phone: string | null;
  is_active: boolean;
  /** Passed from the page so the modal can show which store this employee belongs to */
  storeName?: string;
}

interface EmployeeModalProps {
  employee: EmployeeModalData | null;
  onClose: () => void;
}

export default function EmployeeModal({ employee, onClose }: EmployeeModalProps) {
  if (!employee) return null;

  const fullName = `${employee.prenom} ${employee.nom}`.trim();
  const initials = `${employee.prenom.charAt(0)}${employee.nom.charAt(0)}`.toUpperCase();

  return (
    <DetailModal
      isOpen={!!employee}
      onClose={onClose}
      title={fullName}
      subtitle="Employee details"
      icon={<User className="h-5 w-5" />}
    >
      <div className="space-y-5">
        {/* Avatar + name block */}
        <div className="flex items-center gap-4 p-4 bg-[#EBF2FC]/40 rounded-xl">
          <div className="w-14 h-14 rounded-xl bg-[#1A4D8C] flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
            {initials}
          </div>
          <div>
            <p className="text-lg font-bold text-[#1A4D8C]">{fullName}</p>
            <p className="text-sm text-gray-500 mt-0.5">
              {employee.position ?? <span className="italic text-gray-400">No position set</span>}
            </p>
          </div>
        </div>

        {/* Status badge */}
        <div className="flex">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            employee.is_active
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}>
            {employee.is_active
              ? <CheckCircle className="h-3.5 w-3.5" />
              : <XCircle className="h-3.5 w-3.5" />}
            {employee.is_active ? "Active" : "Inactive"}
          </span>
        </div>

        {/* Detail fields */}
        <div className="bg-gray-50 rounded-xl divide-y divide-gray-100">
          <div className="px-4 py-3">
            <ModalField label="Phone" icon={<Phone className="h-4 w-4" />}>
              {employee.phone ?? <span className="italic text-gray-400">—</span>}
            </ModalField>
          </div>
          <div className="px-4 py-3">
            <ModalField label="Position / Role" icon={<Briefcase className="h-4 w-4" />}>
              {employee.position ?? <span className="italic text-gray-400">—</span>}
            </ModalField>
          </div>
          {employee.storeName && (
            <div className="px-4 py-3">
              <ModalField label="Store" icon={<Store className="h-4 w-4" />}>
                {employee.storeName}
              </ModalField>
            </div>
          )}
          <div className="px-4 py-3">
            <ModalField label="Employee ID">
              <span className="font-mono text-gray-400">#{employee.id}</span>
            </ModalField>
          </div>
        </div>
      </div>
    </DetailModal>
  );
}
