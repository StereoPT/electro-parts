"use server";

import { prisma } from "@/lib/prisma";

export const GetComponent = async (componentId: string) => {
  return prisma.component.findUnique({
    where: { id: componentId },
    include: { category: { select: { name: true } } },
  });
};
