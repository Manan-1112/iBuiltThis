import NavBar from "@/components/ui/navbar/navbar"
import Featured from "@/components/ui/featured-section/featured"
import { CompassIcon, SearchIcon } from "lucide-react"
import ProjectClient from "./ProjectsClient"
import { getAllApprovedProjects } from "@/lib/project"
export default async function Explore() {
  
  const projects=await getAllApprovedProjects();
  const serialized=projects.map((project)=>({
    ...project,_id:project._id.toString()
  }))
  
  return (
    <main>
      <NavBar />
      <ProjectClient projects={serialized}/>
    </main>
  )
}