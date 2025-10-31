import prisma from "../lib/prisma";
import { type Course } from "../models/courses";
import { ResponseError } from "../errors/response_error";
import { CreateCourseSchema, UpdateCourseSchema } from "../validation/courses_validation";
import type { CreateCourseRequest, UpdateCourseRequest } from "../models/courses";

export class CoursesService {
  static async getAll(): Promise<Course[]> {
    try {
      const courses = await prisma.kursus.findMany({
        orderBy: {
          created_at: "desc",
        },
      });
      return courses;
    } catch (error) {
      console.error("Error fetching courses:", error);
      throw new ResponseError(400, "Data kursus tidak ditemukan");
    }
  }

  static async getById(id: number): Promise<Course | null> {
    try {
      const course = await prisma.kursus.findUnique({ where: { id } });
      return course;
    } catch (error) {
      console.error("Error fetching course by id:", error);
      throw new ResponseError(400, "Kursus tidak ditemukan.");
    }
  }

  static async create(
    request: CreateCourseRequest
  ): Promise<{ id: number; nama_kursus: string }> {
    try {
      // Validate using Zod schema; let error middleware handle ZodError
      CreateCourseSchema.parse(request);

  const course = await (prisma as any).kursus.create({
        data: {
          nama_kursus: request.nama_kursus,
          durasi: request.durasi,
          gambar_url: request.gambar_url || null,
          harga: (request as any).harga ?? null,
          jadwal: (request as any).jadwal ?? null,
          silabus: (request as any).silabus ?? null,
          prasyarat: (request as any).prasyarat ?? null,
          sertifikasi: (request as any).sertifikasi ?? false,
          sertifikasi_info: (request as any).sertifikasi_info ?? null,
          kategori_id: (request as any).kategori_id ?? null,
        },
      });

      return {
        id: course.id,
        nama_kursus: course.nama_kursus,
      };
    } catch (error) {
      if (error instanceof ResponseError) {
        throw error;
      }
      console.error("Error creating course:", error);
      throw new ResponseError(400, "Nama kursus wajib diisi.");
    }
  }

  static async update(
    id: number,
    request: UpdateCourseRequest
  ): Promise<Course> {
    try {
      // Validate (partial) using Zod
      UpdateCourseSchema.parse(request);
      // Check if course exists
      const existingCourse = await (prisma as any).kursus.findUnique({
        where: { id },
      });

      if (!existingCourse) {
        throw new ResponseError(400, "Kursus tidak ditemukan.");
      }

      // Update course
      const updatedCourse = await (prisma as any).kursus.update({
        where: { id },
        data: {
          nama_kursus: request.nama_kursus || existingCourse.nama_kursus,
          durasi: request.durasi || existingCourse.durasi,
          gambar_url:
            request.gambar_url !== undefined
              ? request.gambar_url
              : existingCourse.gambar_url,
          harga:
            (request as any).harga !== undefined
              ? (request as any).harga
              : existingCourse.harga,
          jadwal:
            (request as any).jadwal !== undefined
              ? (request as any).jadwal
              : existingCourse.jadwal,
          silabus:
            (request as any).silabus !== undefined
              ? (request as any).silabus
              : existingCourse.silabus,
          prasyarat:
            (request as any).prasyarat !== undefined
              ? (request as any).prasyarat
              : existingCourse.prasyarat,
          sertifikasi:
            (request as any).sertifikasi !== undefined
              ? (request as any).sertifikasi
              : existingCourse.sertifikasi,
          sertifikasi_info:
            (request as any).sertifikasi_info !== undefined
              ? (request as any).sertifikasi_info
              : existingCourse.sertifikasi_info,
          kategori_id:
            (request as any).kategori_id !== undefined
              ? (request as any).kategori_id
              : existingCourse.kategori_id,
        },
      });

      return updatedCourse;
    } catch (error) {
      if (error instanceof ResponseError) {
        throw error;
      }
      console.error("Error updating course:", error);
      throw new ResponseError(400, "Nama kursus wajib diisi.");
    }
  }

  static async delete(id: number): Promise<string> {
    try {
      await prisma.kursus.delete({
        where: { id },
      });

      return "Kursus berhasil dihapus";
    } catch (error: any) {
      if (error.code === "P2025") {
        throw new ResponseError(400, "Kursus tidak ditemukan.");
      }
      console.error("Error deleting course:", error);
      throw new ResponseError(400, "Kursus tidak ditemukan.");
    }
  }
}
