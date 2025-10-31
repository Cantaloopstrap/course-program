export type Course = {
  id: number;
  nama_kursus: string;
  durasi: string;
  gambar_url: string | null;
  harga?: string | number | null;
  jadwal?: string | null;
  silabus?: any;
  prasyarat?: string | null;
  sertifikasi?: boolean;
  sertifikasi_info?: string | null;
  kategori_id?: number | null;
  created_at: Date;
  updated_at: Date;
};

export type CreateCourseRequest = {
  nama_kursus: string;
  durasi: string;
  gambar_url?: string;
  harga?: number | string;
  jadwal?: string;
  silabus?: any;
  prasyarat?: string;
  sertifikasi?: boolean;
  sertifikasi_info?: string;
  kategori_id?: number;
};

export type UpdateCourseRequest = {
  nama_kursus?: string;
  durasi?: string;
  gambar_url?: string;
  harga?: number | string;
  jadwal?: string;
  silabus?: any;
  prasyarat?: string;
  sertifikasi?: boolean;
  sertifikasi_info?: string;
  kategori_id?: number | null;
};

export type getCourseResponse = Course[];

export type CreateCourseResponse = {
  id: number;
  nama_kursus: string;
};

export type UpdateCourseResponse = Course;
