
import { Star } from "lucide-react"
import Card from "./featured-card"
import { getAllApprovedProjects } from "@/lib/project"

export default async function Featured(){
    const projects=await getAllApprovedProjects();

    return(
        <div className="pt-10 pb-20 flex flex-col ">
          
            <div className="m-4 grid grid-cols-3 gap-8 px-20 ">

              {projects.map((project)=>(
                (
                    <Card  key={project._id.toString()} title={project.title} desc={project.description} tags={project.technologies} githubLink={project.githubLink} liveLink={project.liveUrl} isFeatured={project.isFeatured} projectId={project._id.toString()}/>
                )
    ))}
            </div>
            
        </div>
    )
}