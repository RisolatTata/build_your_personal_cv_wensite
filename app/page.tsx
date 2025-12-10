"use client";

import { useEffect, useState } from 'react';
import { CVData, defaultCVData, Experience, Education, Skill, Project } from '@/types/cv';
import { loadCVData, saveCVData } from '@/lib/cv-storage';
import { CVHeader } from '@/components/cv/CVHeader';
import { CVAbout } from '@/components/cv/CVAbout';
import { CVExperience } from '@/components/cv/CVExperience';
import { CVEducation } from '@/components/cv/CVEducation';
import { CVSkills } from '@/components/cv/CVSkills';
import { CVProjects } from '@/components/cv/CVProjects';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Save, Eye, Plus, Trash2, Upload, X, Edit, Download, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function HomePage() {
  const { toast } = useToast();
  const [cvData, setCvData] = useState<CVData>(defaultCVData);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    const data = loadCVData();
    setCvData(data);
    if (data.personalInfo.photo) {
      setPhotoPreview(data.personalInfo.photo);
    }
    setIsLoading(false);
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPhotoPreview(result);
        setCvData(prev => ({
          ...prev,
          personalInfo: { ...prev.personalInfo, photo: result }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    saveCVData(cvData);
    toast({
      title: "Success!",
      description: "Your CV has been saved successfully.",
    });
  };

  const handleSaveAndView = () => {
    saveCVData(cvData);
    setIsEditMode(false);
    toast({
      title: "Success!",
      description: "Your CV has been saved.",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      skills: []
    };
    setCvData(prev => ({ ...prev, experience: [...prev.experience, newExp] }));
  };

  const removeExperience = (id: string) => {
    setCvData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    setCvData(prev => ({
      ...prev,
      experience: prev.experience.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      description: ''
    };
    setCvData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const removeEducation = (id: string) => {
    setCvData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const updateEducation = (id: string, field: keyof Education, value: any) => {
    setCvData(prev => ({
      ...prev,
      education: prev.education.map(edu =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: '',
      category: 'Technical'
    };
    setCvData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
  };

  const removeSkill = (id: string) => {
    setCvData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill.id !== id)
    }));
  };

  const updateSkill = (id: string, field: keyof Skill, value: any) => {
    setCvData(prev => ({
      ...prev,
      skills: prev.skills.map(skill =>
        skill.id === id ? { ...skill, [field]: value } : skill
      )
    }));
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: '',
      description: '',
      technologies: [],
      link: ''
    };
    setCvData(prev => ({ ...prev, projects: [...prev.projects, newProject] }));
  };

  const removeProject = (id: string) => {
    setCvData(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  };

  const updateProject = (id: string, field: keyof Project, value: any) => {
    setCvData(prev => ({
      ...prev,
      projects: prev.projects.map(proj =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your CV...</p>
        </div>
      </div>
    );
  }

  const hasData = cvData.personalInfo.name || cvData.experience.length > 0 || cvData.education.length > 0;

  // Edit Mode View
  if (isEditMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Edit Your CV</h1>
            <p className="text-gray-600">Fill in your information to create a beautiful CV</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mb-6">
            <Button onClick={handleSave} variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button onClick={handleSaveAndView} className="bg-pink-500 hover:bg-pink-600 text-white">
              <EyeOff className="h-4 w-4 mr-2" />
              Save & Exit Edit Mode
            </Button>
          </div>

          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 bg-pink-100">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="experience">Experience</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
            </TabsList>

            {/* Personal Info Tab */}
            <TabsContent value="personal">
              <Card className="border-pink-200">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Your basic information and about section</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Photo Upload */}
                  <div className="space-y-2">
                    <Label>Profile Photo</Label>
                    <div className="flex items-center gap-4">
                      {photoPreview ? (
                        <div className="relative">
                          <img src={photoPreview} alt="Preview" className="w-32 h-32 rounded-full object-cover border-2 border-pink-300" />
                          <Button
                            size="sm"
                            variant="destructive"
                            className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                            onClick={() => {
                              setPhotoPreview('');
                              setCvData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, photo: '' } }));
                            }}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        <div className="w-32 h-32 rounded-full bg-pink-100 border-2 border-pink-300 flex items-center justify-center">
                          <Upload className="h-8 w-8 text-pink-400" />
                        </div>
                      )}
                      <div>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="max-w-xs"
                        />
                        <p className="text-xs text-gray-500 mt-1">Upload a profile photo (JPG, PNG)</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={cvData.personalInfo.name}
                        onChange={(e) => setCvData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, name: e.target.value }
                        }))}
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="title">Professional Title *</Label>
                      <Input
                        id="title"
                        value={cvData.personalInfo.title}
                        onChange={(e) => setCvData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, title: e.target.value }
                        }))}
                        placeholder="Software Developer"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={cvData.personalInfo.email}
                        onChange={(e) => setCvData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, email: e.target.value }
                        }))}
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={cvData.personalInfo.phone}
                        onChange={(e) => setCvData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, phone: e.target.value }
                        }))}
                        placeholder="+1 234 567 8900"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={cvData.personalInfo.location}
                        onChange={(e) => setCvData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, location: e.target.value }
                        }))}
                        placeholder="New York, USA"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="about">About Me</Label>
                    <Textarea
                      id="about"
                      value={cvData.personalInfo.about}
                      onChange={(e) => setCvData(prev => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, about: e.target.value }
                      }))}
                      placeholder="Write a brief introduction about yourself..."
                      rows={6}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Experience Tab */}
            <TabsContent value="experience">
              <Card className="border-pink-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Work Experience</CardTitle>
                      <CardDescription>Add your professional experience</CardDescription>
                    </div>
                    <Button onClick={addExperience} size="sm" className="bg-pink-500 hover:bg-pink-600">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Experience
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {cvData.experience.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No experience added yet. Click "Add Experience" to get started.</p>
                  ) : (
                    cvData.experience.map((exp, index) => (
                      <div key={exp.id} className="p-4 border border-pink-200 rounded-lg space-y-4 bg-white">
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">Experience {index + 1}</Badge>
                          <Button
                            onClick={() => removeExperience(exp.id)}
                            size="sm"
                            variant="ghost"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Position *</Label>
                            <Input
                              value={exp.position}
                              onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                              placeholder="Software Engineer"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Company *</Label>
                            <Input
                              value={exp.company}
                              onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                              placeholder="Tech Corp"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Start Date</Label>
                            <Input
                              value={exp.startDate}
                              onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                              placeholder="Jan 2020"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>End Date</Label>
                            <Input
                              value={exp.endDate}
                              onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                              placeholder="Dec 2022"
                              disabled={exp.current}
                            />
                          </div>

                          <div className="flex items-center space-x-2 md:col-span-2">
                            <Switch
                              checked={exp.current}
                              onCheckedChange={(checked) => updateExperience(exp.id, 'current', checked)}
                            />
                            <Label>I currently work here</Label>
                          </div>

                          <div className="space-y-2 md:col-span-2">
                            <Label>Description</Label>
                            <Textarea
                              value={exp.description}
                              onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                              placeholder="Describe your responsibilities and achievements..."
                              rows={4}
                            />
                          </div>

                          <div className="space-y-2 md:col-span-2">
                            <Label>Skills (comma-separated)</Label>
                            <Input
                              value={exp.skills.join(', ')}
                              onChange={(e) => updateExperience(exp.id, 'skills', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                              placeholder="React, TypeScript, Node.js"
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Education Tab */}
            <TabsContent value="education">
              <Card className="border-pink-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Education</CardTitle>
                      <CardDescription>Add your educational background</CardDescription>
                    </div>
                    <Button onClick={addEducation} size="sm" className="bg-pink-500 hover:bg-pink-600">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Education
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {cvData.education.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No education added yet. Click "Add Education" to get started.</p>
                  ) : (
                    cvData.education.map((edu, index) => (
                      <div key={edu.id} className="p-4 border border-pink-200 rounded-lg space-y-4 bg-white">
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">Education {index + 1}</Badge>
                          <Button
                            onClick={() => removeEducation(edu.id)}
                            size="sm"
                            variant="ghost"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Degree *</Label>
                            <Input
                              value={edu.degree}
                              onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                              placeholder="Bachelor of Science"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Field of Study</Label>
                            <Input
                              value={edu.field}
                              onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                              placeholder="Computer Science"
                            />
                          </div>

                          <div className="space-y-2 md:col-span-2">
                            <Label>School/University *</Label>
                            <Input
                              value={edu.school}
                              onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                              placeholder="University of Technology"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Start Date</Label>
                            <Input
                              value={edu.startDate}
                              onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                              placeholder="2015"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>End Date</Label>
                            <Input
                              value={edu.endDate}
                              onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                              placeholder="2019"
                            />
                          </div>

                          <div className="space-y-2 md:col-span-2">
                            <Label>Description (Optional)</Label>
                            <Textarea
                              value={edu.description || ''}
                              onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                              placeholder="Additional details about your education..."
                              rows={3}
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Skills Tab */}
            <TabsContent value="skills">
              <Card className="border-pink-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Skills</CardTitle>
                      <CardDescription>Add your professional skills</CardDescription>
                    </div>
                    <Button onClick={addSkill} size="sm" className="bg-pink-500 hover:bg-pink-600">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Skill
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cvData.skills.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No skills added yet. Click "Add Skill" to get started.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {cvData.skills.map((skill) => (
                        <div key={skill.id} className="p-4 border border-pink-200 rounded-lg space-y-3 bg-white">
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="bg-pink-50">Skill</Badge>
                            <Button
                              onClick={() => removeSkill(skill.id)}
                              size="sm"
                              variant="ghost"
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="space-y-2">
                            <Label>Skill Name *</Label>
                            <Input
                              value={skill.name}
                              onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                              placeholder="React"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Category</Label>
                            <Input
                              value={skill.category}
                              onChange={(e) => updateSkill(skill.id, 'category', e.target.value)}
                              placeholder="Frontend, Backend, Tools, etc."
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Projects Tab */}
            <TabsContent value="projects">
              <Card className="border-pink-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Projects</CardTitle>
                      <CardDescription>Showcase your work and projects</CardDescription>
                    </div>
                    <Button onClick={addProject} size="sm" className="bg-pink-500 hover:bg-pink-600">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Project
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {cvData.projects.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No projects added yet. Click "Add Project" to get started.</p>
                  ) : (
                    cvData.projects.map((project, index) => (
                      <div key={project.id} className="p-4 border border-pink-200 rounded-lg space-y-4 bg-white">
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">Project {index + 1}</Badge>
                          <Button
                            onClick={() => removeProject(project.id)}
                            size="sm"
                            variant="ghost"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Project Name *</Label>
                            <Input
                              value={project.name}
                              onChange={(e) => updateProject(project.id, 'name', e.target.value)}
                              placeholder="My Awesome Project"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Description *</Label>
                            <Textarea
                              value={project.description}
                              onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                              placeholder="Describe your project..."
                              rows={3}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Technologies (comma-separated)</Label>
                            <Input
                              value={project.technologies.join(', ')}
                              onChange={(e) => updateProject(project.id, 'technologies', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                              placeholder="React, Node.js, MongoDB"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>Project Link (Optional)</Label>
                            <Input
                              value={project.link || ''}
                              onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                              placeholder="https://github.com/username/project"
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Bottom Action Buttons */}
          <div className="flex gap-2 mt-8 pb-8">
            <Button onClick={handleSave} variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button onClick={handleSaveAndView} className="bg-pink-500 hover:bg-pink-600 text-white">
              <EyeOff className="h-4 w-4 mr-2" />
              Save & Exit Edit Mode
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // View Mode
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white">
      {/* Action Buttons - Hidden when printing */}
      <div className="print:hidden fixed top-4 right-4 z-50 flex gap-2">
        <Button 
          onClick={() => setIsEditMode(true)}
          variant="outline" 
          className="bg-white border-pink-300 text-pink-600 hover:bg-pink-50"
        >
          <Edit className="h-4 w-4 mr-2" />
          Edit CV
        </Button>
        <Button 
          onClick={handlePrint}
          variant="default"
          className="bg-pink-500 hover:bg-pink-600 text-white"
        >
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>

      {/* CV Content */}
      <div className="max-w-5xl mx-auto">
        {!hasData ? (
          <div className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center space-y-6 max-w-md">
              <div className="w-24 h-24 bg-pink-200 rounded-full flex items-center justify-center mx-auto">
                <Edit className="h-12 w-12 text-pink-500" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800">Welcome to Your CV Builder</h1>
              <p className="text-gray-600">
                Get started by creating your professional CV. Click the button below to add your information.
              </p>
              <Button 
                onClick={() => setIsEditMode(true)}
                size="lg" 
                className="bg-pink-500 hover:bg-pink-600 text-white"
              >
                <Edit className="h-5 w-5 mr-2" />
                Create Your CV
              </Button>
            </div>
          </div>
        ) : (
          <>
            <CVHeader personalInfo={cvData.personalInfo} />
            
            <div className="container mx-auto px-4 py-8">
              <CVAbout about={cvData.personalInfo.about} />
              <CVExperience experience={cvData.experience} />
              <CVEducation education={cvData.education} />
              <CVSkills skills={cvData.skills} />
              <CVProjects projects={cvData.projects} />
            </div>

            {/* Footer */}
            <footer className="print:hidden bg-pink-50 border-t border-pink-200 py-6 mt-12">
              <div className="container mx-auto px-4 text-center text-gray-600 text-sm">
                <p>Built with ❤️ using Next.js and Tailwind CSS</p>
              </div>
            </footer>
          </>
        )}
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
