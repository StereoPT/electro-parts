"use server";

import { prisma } from "@/lib/prisma";

export const GetCategory = async (categoryId: string) => {
  return prisma.category.findUnique({ where: { id: categoryId } });
};
