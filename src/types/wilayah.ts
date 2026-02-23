export interface District {
  id: number;
  name: string;
  regency_id: number;
}

export interface Provinces {
  id: number;
  name: string;
}

export interface Regencies {
  id: number;
  name: string;
  province_id: number;
}
