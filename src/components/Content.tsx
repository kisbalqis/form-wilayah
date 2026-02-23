import React from "react";

interface ContentProps {
  provinsi: string;
  kabupaten: string;
  kecamatan: string;
}

const Content: React.FC<ContentProps> = ({
  provinsi,
  kabupaten,
  kecamatan,
}) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-10">
      <div>
        <p className="text-xs tracking-widest text-blue-500 font-semibold">
          PROVINSI
        </p>
        <h1 className="text-5xl font-bold text-gray-800 mt-2">
          {provinsi || "-"}
        </h1>
      </div>

      <div className="text-gray-300 text-2xl">↓</div>

      <div>
        <p className="text-xs tracking-widest text-blue-500 font-semibold">
          KOTA / KABUPATEN
        </p>
        <h1 className="text-4xl font-bold text-gray-800 mt-2">
          {kabupaten || "-"}
        </h1>
      </div>

      <div className="text-gray-300 text-2xl">↓</div>

      <div>
        <p className="text-xs tracking-widest text-blue-500 font-semibold">
          KECAMATAN
        </p>
        <h1 className="text-3xl font-bold text-gray-800 mt-2">
          {kecamatan || "-"}
        </h1>
      </div>
    </div>
  );
};

export default Content;