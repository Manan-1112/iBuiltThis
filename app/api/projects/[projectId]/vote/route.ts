import {auth} from "@clerk/nextjs/server"
import { getProjectById } from "@/lib/project";
import { updateVote } from "@/lib/vote";
import mongoose from "mongoose";
export async function POST(req:Request,{params}:{params:Promise<{projectId:string}>}) {

    const {userId}=await auth()
    if(!userId) {
        return new Response("Unauthenticated",{status:404})
    }
    const {projectId}=await params;
       if(!mongoose.Types.ObjectId.isValid(projectId)) return new Response("Invalid Project ID",{status:400})
   
       const project=await getProjectById(projectId);
      
       if(!project){
           return new Response("No project found",{status:404})
       }
       const votes=await updateVote(userId,projectId)
       return Response.json({votes})

}