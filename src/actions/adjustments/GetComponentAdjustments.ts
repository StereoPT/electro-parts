"use server";

import { prisma } from "@/lib/prisma";

// Same row shape as GetAdjustments, so both lists can share their columns.
export const GetComponentAdjustments = async (componentId: string) => {
  return prisma.adjustment.findMany({
    where: { componentId },
    include: { component: { select: { name: true, manufacturer: true } } },
    orderBy: [{ date: "desc" }, { createdAt: "desc" }],
  });
};
