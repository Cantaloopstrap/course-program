export type Registration = {
  id: number;
  nama_lengkap: string;
  email: string;
  kursus_id: number;
  telepon?: string | null;
  perusahaan?: string | null;
  status?: "PENDING" | "CONFIRMED" | "CANCELLED";
  catatan?: string | null;
  tanggal_daftar: Date;
  created_at: Date;
  updated_at: Date;
};

export type CreateRegistrationRequest = {
  nama_lengkap: string;
  email: string;
  kursus_id: number;
  telepon?: string;
  perusahaan?: string;
  catatan?: string;
};

export type GetRegistrationsResponse = {
  data: Registration[];
  paging: {
    current_page: number;
    total_page: number;
    size: number;
  };
};
