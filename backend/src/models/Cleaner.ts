import mongoose, { Schema, Document } from 'mongoose'

export interface ICleaner extends Document {
  name: string
  email: string
  phone?: string
  hourlyRate?: number | null
  services: string[]
  notes?: string
  createdAt: Date
}

const CleanerSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, index: { unique: true } },
    phone: { type: String },
    hourlyRate: { type: Number, default: null },
    services: { type: [String], default: [] },
    notes: { type: String }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
)

export const Cleaner = mongoose.model<ICleaner>('Cleaner', CleanerSchema)

export default Cleaner
