import React from "react";

interface BreadcrumbProps {
  provinsi: string;
  kabupaten: string;
  kecamatan: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  provinsi,
  kabupaten,
  kecamatan,
}) => {
  return (
    <div className="flex items-center gap-2 text-gray-700 font-medium">
      <span className="text-gray-500">Indonesia</span>

      <span className="text-gray-400">›</span>

      <span>{provinsi || "-"}</span>

      <span className="text-gray-400">›</span>

      <span>{kabupaten || "-"}</span>

      <span className="text-gray-400">›</span>

      <span className="font-semibold text-blue-800">{kecamatan || "-"}</span>
    </div>
  );
};

export default Breadcrumb;
