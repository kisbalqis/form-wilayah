import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Content from "../../components/Content";
import Breadcrumb from "../../components/Breadcrumb";

const FilterWilayahPage: React.FC = () => {
  const [provinsi, setProvinsi] = useState("Jawa Barat");
  const [kabupaten, setKabupaten] = useState("Kota Bandung");
  const [kecamatan, setKecamatan] = useState("Coblong");

  const handleReset = () => {
    setProvinsi("");
    setKabupaten("");
    setKecamatan("");
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      <Sidebar
        provinsi={provinsi}
        kabupaten={kabupaten}
        kecamatan={kecamatan}
        setProvinsi={setProvinsi}
        setKabupaten={setKabupaten}
        setKecamatan={setKecamatan}
        handleReset={handleReset}
      />

      <div className="flex-1 p-8 flex flex-col ">
        <Breadcrumb
          provinsi={provinsi}
          kabupaten={kabupaten}
          kecamatan={kecamatan}
        />
        <Content
          provinsi={provinsi}
          kabupaten={kabupaten}
          kecamatan={kecamatan}
        />
      </div>
    </div>
  );
};

export default FilterWilayahPage;
