"use server";

import { prisma } from "@/lib/prisma";

// Returns null for an unknown id so the details page can show not-found.
export const GetComponent = async (componentId: string) => {
  return prisma.component.findUnique({
    where: { id: componentId },
    include: { category: { select: { name: true } } },
  });
};
