import { model } from "mongoose";
import { HoldingsSchema } from "../Schemas/holdingSchemas.js";

export const holdingsModels = model("holding", HoldingsSchema);