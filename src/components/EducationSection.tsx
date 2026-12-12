import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, GraduationCap, Award } from 'lucide-react';

interface EducationSectionProps {
  isVisible: boolean;
}

const EducationSection: React.FC<EducationSectionProps> = ({ isVisible }) => {
  const education = [
    {
      degree: 'B.Tech – Computer Science Engineering (AI & ML)',
      institution: 'Malla Reddy Institute of Engineering and Technology (MRIET)',
      location: 'Hyderabad, Telangana, India',
      duration: '2022 – 2026',
      score: 'CGPA: 8.51 / 10',
      status: '2026 Graduate',
      highlights: [
        'Neural Networks & Deep Learning',
        'Data Structures & Algorithms',
        'Computer Vision & Pattern Recognition',
        'Database Management Systems'
      ],
    }
  ];

  return (
    <section id="education" data-animate className="section-container bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-badge">Education</span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Undergraduate engineering foundation
          </p>
        </div>

        <div className={`max-w-4xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {education.map((edu, index) => (
            <Card key={index} className="card-interactive ring-1 ring-primary/25">
              <CardContent className="p-5 sm:p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start gap-4 sm:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{edu.degree}</h3>
                        <p className="text-primary font-semibold mt-0.5">{edu.institution}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary">
                          {edu.status}
                        </span>
                        <span className="flex items-center gap-1 px-3 py-1 text-xs font-bold rounded-full bg-accent/10 text-accent">
                          <Award className="w-3.5 h-3.5" />
                          {edu.score}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {edu.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {edu.duration}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {edu.highlights.map((highlight, idx) => (
                        <span key={idx} className="skill-badge">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
