import React, { useEffect, useState } from "react";
import Select from "./Select";
import { ProvinceIcon, CityIcon, DistrictIcon } from "./Icons";
import {
  provinces,
  regencies,
  getDistrictByRegency,
} from "../services/wilayahApi";
import type { District } from "../types/wilayah";

interface SidebarProps {
  provinsi: string;
  kabupaten: string;
  kecamatan: string;
  setProvinsi: (val: string) => void;
  setKabupaten: (val: string) => void;
  setKecamatan: (val: string) => void;
  handleReset: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  provinsi,
  kabupaten,
  kecamatan,
  setProvinsi,
  setKabupaten,
  setKecamatan,
  handleReset,
}) => {
  const [kabupatenOptions, setKabupatenOptions] = useState<string[]>([]);
  const [districtOptions, setDistrictOptions] = useState<string[]>([]);

  useEffect(() => {
    if (provinsi) {
      const selectedProvince = provinces.find((p) => p.name === provinsi);

      if (selectedProvince) {
        const filtered = regencies.filter(
          (r) => r.province_id === selectedProvince.id,
        );
        setKabupatenOptions(filtered.map((r) => r.name));
      } else {
        setKabupatenOptions([]);
      }
    } else {
      setKabupatenOptions([]);
    }

    setKabupaten("");
    setKecamatan("");
  }, [provinsi]);

  useEffect(() => {
    if (!kabupaten) {
      setDistrictOptions([]);
      return;
    }

    const selectedRegency = regencies.find((r) => r.name === kabupaten);

    if (!selectedRegency) {
      setDistrictOptions([]);
      return;
    }

    const data = getDistrictByRegency(selectedRegency.id);
    setDistrictOptions(data.map((d) => d.name));
  }, [kabupaten]);

  return (
    <div className="w-full md:w-80 bg-grey md:border-r md:border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 2a10 10 0 100 20 10 10 0 000-20z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"
            />
          </svg>
        </div>

        <h1 className="text-lg font-semibold text-gray-700">
          Frontend Assessment
        </h1>
      </div>

      <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-6">
        Filter Wilayah
      </h2>

      <div className="space-y-5">
        <Select
          label="PROVINSI"
          value={provinsi}
          options={provinces.map((p) => p.name)}
          onChange={setProvinsi}
          icon={<ProvinceIcon className="w-4 h-4" />}
        />

        <Select
          label="KOTA/KABUPATEN"
          value={kabupaten}
          options={kabupatenOptions}
          onChange={setKabupaten}
          disabled={!provinsi}
          icon={<CityIcon className="w-4 h-4" />}
        />

        <Select
          label="KECAMATAN"
          value={kecamatan}
          options={districtOptions}
          onChange={setKecamatan}
          disabled={!kabupaten}
          icon={<DistrictIcon className="w-4 h-4" />}
        />
      </div>

      <button
        onClick={handleReset}
        className="w-full mt-8 border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition"
      >
        RESET
      </button>
    </div>
  );
};

export default Sidebar;
