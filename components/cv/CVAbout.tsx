import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CVAboutProps {
  about: string;
}

export function CVAbout({ about }: CVAboutProps) {
  if (!about) return null;

  return (
    <section className="py-8">
      <Card className="border-pink-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <div className="h-1 w-8 bg-pink-400 rounded"></div>
            About Me
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {about}
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
