import mongoose, { Schema, model,models } from "mongoose";

const VoteSchema = new Schema(
  {
    clerkUserId: {
      type: String,
      required: true,
    },

    
    projectId: {
      type: Schema.Types.ObjectId,
      ref:'Project',
      required: true,
      
    },
  },
  {
    timestamps: true,
  }
);

VoteSchema.index({ projectStatus: 1, createdAt: -1 });
VoteSchema.index({ clerkUserId: 1,projectId:1 },
    {unique:true}
);

const Vote =models.Vote ||
  model("Vote", VoteSchema);

export default Vote;
