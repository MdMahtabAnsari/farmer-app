import { z } from 'zod';

export const media = z.object({
    name: z.string({ message: "name must be string" }).trim().min(1, { message: "name is required" }),
    type: z.string({ message: "type must be string" }).trim().min(1, { message: "type is required" }),
    size: z.number({ message: "size must be number" }).min(0, { message: "size must be at least 0" }),
    uri: z.string({ message: "uri must be string" }).trim().url({ message: "uri must be a valid URL" }),
});

export const panCard = z.string({ message: "panCard must be string" }).trim().length(10, { message: "panCard must be 10 characters" }).regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, { message: "panCard must be a valid PAN card number" });

export const FarmerSchema = z.object({
    name: z.string({ message: "name must be string" }).trim().min(1, { message: "name is required" }).max(20, { message: "name must be at most 20 characters" }),
    mobile: z.string({ message: "mobile must be string" }).trim().length(10, { message: "mobile must be 10 characters" }).regex(/^[0-9]+$/, { message: "mobile must be a valid number" }),
    address: z.string({ message: "address must be string" }).trim().min(10, { message: "address must be at least 10 characters" }).max(100, { message: "address must be at most 100 characters" }),
    panCard:panCard,
    district: z.string({ message: "district must be string" }).trim().min(1, { message: "district is required" }).max(20, { message: "district must be at most 20 characters" }),
    farmingType: z.string({ message: "farmingType must be string" }).trim().min(1, { message: "farmingType is required" }).max(30, { message: "farmingType must be at most 30 characters" }),
    toolUsed: z.string({ message: "toolUsed must be string" }).trim().min(1, { message: "toolUsed is required" }).max(50, { message: "toolUsed must be at most 50 characters" }),
    employeeId: z.string({ message: "employeeId must be string" }).trim().min(1, { message: "employeeId is required" }).max(30, { message: "employeeId must be at most 30 characters" }),
    feedback: z.string({ message: "feedback must be string" }).trim().min(0, { message: "feedback is required" }).max(100, { message: "feedback must be at most 100 characters" }).optional(),
    bankLoanTaken: z.boolean(),
    repayingLoan: z.boolean(),
    ownPersonalFarm: z.boolean(),
    needPesticides: z.boolean(),
    farmArea: z.number({ message: "farmArea must be number" }).min(0, { message: "farmArea must be at least 0" }).max(10000, { message: "farmArea must be at most 10000" }),
    // date of collection in the format DD-MM-YYYY
    dateOfCollection: z.string({ message: "dateOfCollection must be string" }).trim().length(10, { message: "dateOfCollection must be 10 characters" }).regex(/^\d{2}-\d{2}-\d{4}$/, { message: "dateOfCollection must be in the format DD-MM-YYYY" }),
    media: media.optional(),
});

export type FarmerSchemaType = z.infer<typeof FarmerSchema>;
export type MediaType = z.infer<typeof media>;


