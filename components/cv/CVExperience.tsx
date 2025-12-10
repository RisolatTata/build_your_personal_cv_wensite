import { Experience } from '@/types/cv';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase } from 'lucide-react';

interface CVExperienceProps {
  experience: Experience[];
}

export function CVExperience({ experience }: CVExperienceProps) {
  if (!experience || experience.length === 0) return null;

  return (
    <section className="py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <div className="h-1 w-8 bg-pink-400 rounded"></div>
          Work Experience
        </h2>
      </div>
      
      <div className="space-y-4">
        {experience.map((exp) => (
          <Card key={exp.id} className="border-pink-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-pink-500" />
                    {exp.position}
                  </CardTitle>
                  <p className="text-lg text-pink-600 font-medium">{exp.company}</p>
                </div>
                <Badge variant={exp.current ? "default" : "secondary"} className="self-start">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4 whitespace-pre-wrap">{exp.description}</p>
              {exp.skills && exp.skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="bg-pink-50 border-pink-300 text-pink-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
