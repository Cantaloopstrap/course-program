import { z } from "zod";

export const CreateCourseSchema = z.object({
  nama_kursus: z.string().min(1, "Nama kursus wajib diisi"),
  durasi: z.string().min(1, "Durasi wajib diisi"),
  gambar_url: z.string().optional(),
  harga: z.number().nonnegative().optional(),
  jadwal: z.string().optional(),
  silabus: z.any().optional(),
  prasyarat: z.string().optional(),
  sertifikasi: z.boolean().optional(),
  sertifikasi_info: z.string().optional(),
  kategori_id: z.number().int().positive().optional(),
});

export const UpdateCourseSchema = CreateCourseSchema.partial();

export type CreateCourseRequest = z.infer<typeof CreateCourseSchema>;
export type UpdateCourseRequest = z.infer<typeof UpdateCourseSchema>;

export default { CreateCourseSchema, UpdateCourseSchema };
