import { Education } from '@/types/cv';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap } from 'lucide-react';

interface CVEducationProps {
  education: Education[];
}

export function CVEducation({ education }: CVEducationProps) {
  if (!education || education.length === 0) return null;

  return (
    <section className="py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <div className="h-1 w-8 bg-pink-400 rounded"></div>
          Education
        </h2>
      </div>
      
      <div className="space-y-4">
        {education.map((edu) => (
          <Card key={edu.id} className="border-pink-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-pink-500" />
                    {edu.degree}
                  </CardTitle>
                  <p className="text-lg text-pink-600 font-medium">{edu.school}</p>
                  {edu.field && (
                    <p className="text-sm text-gray-600">Field: {edu.field}</p>
                  )}
                </div>
                <Badge variant="secondary" className="self-start">
                  {edu.startDate} - {edu.endDate}
                </Badge>
              </div>
            </CardHeader>
            {edu.description && (
              <CardContent>
                <p className="text-gray-700 whitespace-pre-wrap">{edu.description}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
