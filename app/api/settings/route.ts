import { db } from "@/db";
import { workspaceSettings } from "@/db/schema";
import { apiError, createId, readJson, toAmount } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { workspaceSettingsUpdateSchema } from "@/lib/validations";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const [existing] = await db
      .select()
      .from(workspaceSettings)
      .where(eq(workspaceSettings.userId, user.id));

    if (existing) {
      return Response.json({ data: existing });
    }

    const [created] = await db
      .insert(workspaceSettings)
      .values({
        id: createId(),
        userId: user.id,
        freelancerName: user.name ?? "Rafi",
        email: user.email
      })
      .returning();

    return Response.json({ data: created }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await requireUser();
    const input = await readJson(request, workspaceSettingsUpdateSchema);
    const updateValues = Object.fromEntries(
      Object.entries({
        ...input,
        defaultTaxRate: input.defaultTaxRate === undefined ? undefined : toAmount(input.defaultTaxRate),
        updatedAt: new Date()
      }).filter(([, value]) => value !== undefined)
    );

    const [data] = await db
      .insert(workspaceSettings)
      .values({
        id: createId(),
        userId: user.id,
        freelancerName: input.freelancerName ?? user.name ?? "Rafi",
        businessName: input.businessName,
        email: input.email ?? user.email,
        phone: input.phone,
        address: input.address,
        defaultCurrency: input.defaultCurrency ?? "USD",
        invoicePrefix: input.invoicePrefix ?? "RFT-INV",
        receiptPrefix: input.receiptPrefix ?? "RFT-RCP",
        nextInvoiceNumber: input.nextInvoiceNumber ?? 1,
        nextReceiptNumber: input.nextReceiptNumber ?? 1,
        taxLabel: input.taxLabel ?? "Tax",
        defaultTaxRate: toAmount(input.defaultTaxRate),
        logoFileId: input.logoFileId
      })
      .onConflictDoUpdate({
        target: workspaceSettings.userId,
        set: updateValues
      })
      .returning();

    return Response.json({ data });
  } catch (error) {
    return apiError(error);
  }
}
