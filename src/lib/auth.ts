import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./prisma";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "mysql",
    }),
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        // requireEmailVerification: true, // TODO: เปิดเมื่อตั้งค่า SMTP email provider แล้ว
        minPasswordLength: 8
    },
    rateLimit: {
        enabled: true,
        window: 60,
        max: 20,
        storage: "database",
    }
});