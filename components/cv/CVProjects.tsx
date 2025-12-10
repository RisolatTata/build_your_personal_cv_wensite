import { Project } from '@/types/cv';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FolderGit2, ExternalLink } from 'lucide-react';

interface CVProjectsProps {
  projects: Project[];
}

export function CVProjects({ projects }: CVProjectsProps) {
  if (!projects || projects.length === 0) return null;

  return (
    <section className="py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <div className="h-1 w-8 bg-pink-400 rounded"></div>
          Projects
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <Card key={project.id} className="border-pink-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <FolderGit2 className="h-5 w-5 text-pink-500" />
                {project.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 text-sm">{project.description}</p>
              
              {project.technologies && project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <Badge key={index} variant="outline" className="bg-pink-50 border-pink-300 text-pink-700 text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              )}
              
              {project.link && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-pink-300 text-pink-600 hover:bg-pink-50"
                  asChild
                >
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Project
                  </a>
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
