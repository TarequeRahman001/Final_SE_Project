/** Shared schema options: timestamps, and `id` instead of `_id` in responses. */
export const schemaOptions = {
  timestamps: true,
  toJSON: {
    virtuals: true,
    versionKey: false,
    transform: (_doc, ret) => {
      delete ret._id;
      return ret;
    },
  },
};
