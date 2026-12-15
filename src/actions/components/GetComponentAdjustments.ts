"use server";

import { prisma } from "@/lib/prisma";

export const GetComponentAdjustments = async (componentId: string) => {
  return prisma.adjustment.findMany({
    where: { componentId },
    include: {
      component: { select: { name: true, manufacturer: true, model: true } },
    },
    orderBy: [{ date: "desc" }, { createdAt: "desc" }],
  });
};
