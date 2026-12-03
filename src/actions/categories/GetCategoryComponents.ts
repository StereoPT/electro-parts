"use server";

import { prisma } from "@/lib/prisma";

export const GetCategoryComponents = async (categoryId: string) => {
  return prisma.component.findMany({
    where: { categoryId },
    include: { category: { select: { name: true } } },
    orderBy: { name: "asc" },
  });
};
