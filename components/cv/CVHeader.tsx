import { PersonalInfo } from '@/types/cv';
import { Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

interface CVHeaderProps {
  personalInfo: PersonalInfo;
}

export function CVHeader({ personalInfo }: CVHeaderProps) {
  return (
    <div className="bg-gradient-to-br from-pink-50 to-white border-b-2 border-pink-200">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Photo */}
          <div className="flex-shrink-0">
            {personalInfo.photo ? (
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-pink-300 shadow-lg">
                <Image
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-pink-200 border-4 border-pink-300 shadow-lg flex items-center justify-center">
                <span className="text-7xl md:text-8xl text-pink-400">
                  {personalInfo.name ? personalInfo.name.charAt(0).toUpperCase() : '?'}
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
              {personalInfo.name || 'Your Name'}
            </h1>
            <p className="text-xl md:text-2xl text-pink-600 font-medium mb-4">
              {personalInfo.title || 'Your Title'}
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-gray-600">
              {personalInfo.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-pink-500" />
                  <span>{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-pink-500" />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-pink-500" />
                  <span>{personalInfo.location}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
