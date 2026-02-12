import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const categoryId = Number(searchParams.get("category"));

  const templates = await prisma.template.findMany({
    where: {
      templateCategoryId: categoryId,
    },
  });

  return NextResponse.json(templates);
}
