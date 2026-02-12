import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const body = await req.json();

  const { nom, adresse, store_admin_id, template_id } = body;

  // 1️⃣ create store
  const store = await prisma.store.create({
    data: {
      nom,
      adresse,
      store_admin_id,
      templateId: template_id,
      statut: "actif",
    },
  });

  // 2️⃣ get template
  const template = await prisma.template.findUnique({
    where: { id: template_id },
  });

  if (!template) {
    return NextResponse.json(
      { error: "Template not found" },
      { status: 404 }
    );
  }

  // 3️⃣ create site
  const site = await prisma.site.create({
    data: {
      storeId: store.id,
      templateId: template.id,
      primary_color: template.primary_color,
      secondary_color: template.secondary_color,
      url: `https://mystore${store.id}.myapp.com`,
    },
  });

  return NextResponse.json({ store, site });
}
