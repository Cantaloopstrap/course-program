import { z } from "zod";

export const CreateRegistrationSchema = z.object({
  nama_lengkap: z.string().min(1, "Nama lengkap tidak boleh kosong"),
  email: z.string().email("Email tidak valid"),
  kursus_id: z.number().int().positive(),
  telepon: z.string().optional(),
  perusahaan: z.string().optional(),
  catatan: z.string().optional(),
});

export type CreateRegistrationRequest = z.infer<typeof CreateRegistrationSchema>;

export default CreateRegistrationSchema;
