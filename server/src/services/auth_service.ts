import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma";
import { ResponseError } from "../errors/response_error";

const JWT_SECRET = process.env.JWT_SECRET || "change-me";

export class AuthService {
  static async register(request: { email: string; nama: string; password: string }) {
    const { email, nama, password } = request;

    // Check if email already exists
    const existing = await (prisma as any).admin.findUnique({ where: { email } });
    if (existing) {
      throw new ResponseError(400, "Email sudah terdaftar");
    }

    const hashed = await bcrypt.hash(password, 10);

    const admin = await (prisma as any).admin.create({
      data: {
        email,
        nama,
        password: hashed,
      },
    });

    return {
      id: admin.id,
      email: admin.email,
      nama: admin.nama,
    };
  }

  static async login(request: { email: string; password: string }) {
    const { email, password } = request;

    const admin = await (prisma as any).admin.findUnique({ where: { email } });
    if (!admin) {
      throw new ResponseError(401, "Unauthorized");
    }

    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) {
      throw new ResponseError(401, "Unauthorized");
    }

    const payload = { id: admin.id, email: admin.email, nama: admin.nama };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "2h" });

    return { token, admin: payload };
  }
}

export default AuthService;
