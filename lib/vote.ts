import Vote from "@/models/Vote";

export async function updateVote(projectId:string,clerkUserId:string){
     
    const existingVote=await Vote.findOne({clerkUserId,projectId})
    if(existingVote){
        await Vote.findOneAndDelete({clerkUserId,projectId})
    }
    else{
        await Vote.create({clerkUserId,projectId})
    }
    const votes=await Vote.countDocuments({projectId})

    return votes
}