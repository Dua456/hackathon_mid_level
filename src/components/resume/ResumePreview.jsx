import React from 'react';
import { formatDateRange, formatDate } from '../../lib/utils';

const ClassicTemplate = ({ data }) => {
  const {
    personalInfo = {},
    education = [],
    experience = [],
    skills = [],
    projects = [],
    summary = ''
  } = data;

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg border border-gray-200">
      {/* Header */}
      <div className="bg-gray-50 px-8 py-6 border-b border-gray-200">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{personalInfo.fullName}</h1>
          <p className="text-lg text-gray-600 mb-2">{personalInfo.title}</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        {summary && (
          <section className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b pb-1">Summary</h2>
            <p className="text-gray-700 leading-relaxed">{summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b pb-1">Experience</h2>
            {experience.map((exp, index) => (
              <div key={index} className="mb-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                  <span className="text-sm text-gray-600">{formatDateRange(exp.startDate, exp.endDate)}</span>
                </div>
                <p className="text-gray-700 font-medium mb-2">{exp.company}</p>
                <p className="text-gray-600 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b pb-1">Education</h2>
            {education.map((edu, index) => (
              <div key={index} className="mb-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                  <span className="text-sm text-gray-600">{formatDateRange(edu.startDate, edu.endDate)}</span>
                </div>
                <p className="text-gray-700 font-medium mb-1">{edu.institution}</p>
                <p className="text-gray-600 text-sm">{edu.field}</p>
                {edu.grade && <p className="text-gray-600 text-sm">Grade: {edu.grade}</p>}
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b pb-1">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b pb-1">Projects</h2>
            {projects.map((project, index) => (
              <div key={index} className="mb-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-gray-900">{project.name}</h3>
                  {project.startDate && (
                    <span className="text-sm text-gray-600">
                      {formatDateRange(project.startDate, project.endDate)}
                    </span>
                  )}
                </div>
                {project.description && <p className="text-gray-600 mt-1">{project.description}</p>}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:underline text-sm"
                  >
                    {project.link}
                  </a>
                )}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

const ModernTemplate = ({ data }) => {
  const {
    personalInfo = {},
    education = [],
    experience = [],
    skills = [],
    projects = [],
    summary = ''
  } = data;

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">{personalInfo.fullName}</h1>
            <p className="text-xl opacity-90 mb-4">{personalInfo.title}</p>
            {summary && <p className="text-primary-100 leading-relaxed">{summary}</p>}
          </div>
          {personalInfo.photo && (
            <img
              src={personalInfo.photo}
              alt={personalInfo.fullName}
              className="w-24 h-24 rounded-full border-4 border-white ml-auto mt-4 md:mt-0"
            />
          )}
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Contact Info and Skills */}
          <div className="lg:col-span-1">
            {/* Contact Info */}
            <section className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b pb-1">Contact</h2>
              <div className="space-y-2 text-sm">
                {personalInfo.email && (
                  <div className="flex items-center">
                    <span className="mr-2">📧</span>
                    <span>{personalInfo.email}</span>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center">
                    <span className="mr-2">📱</span>
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center">
                    <span className="mr-2">📍</span>
                    <span>{personalInfo.location}</span>
                  </div>
                )}
                {personalInfo.website && (
                  <div className="flex items-center">
                    <span className="mr-2">🌐</span>
                    <a href={personalInfo.website} className="hover:underline">
                      {personalInfo.website.replace('https://', '')}
                    </a>
                  </div>
                )}
              </div>
            </section>

            {/* Skills */}
            {skills.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b pb-1">Skills</h2>
                <div className="grid grid-cols-2 gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column - Experience, Education, Projects */}
          <div className="lg:col-span-2 space-y-6">
            {/* Experience */}
            {experience.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b pb-1">Experience</h2>
                <div className="space-y-4">
                  {experience.map((exp, index) => (
                    <div key={index} className="relative pl-6 border-l-2 border-primary-200">
                      <div className="absolute -left-2 top-2 w-4 h-4 bg-primary-600 rounded-full"></div>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                        <span className="text-sm text-gray-600">{formatDateRange(exp.startDate, exp.endDate)}</span>
                      </div>
                      <p className="text-gray-700 font-medium mb-2">{exp.company}</p>
                      <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {education.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b pb-1">Education</h2>
                <div className="space-y-4">
                  {education.map((edu, index) => (
                    <div key={index} className="relative pl-6 border-l-2 border-primary-200">
                      <div className="absolute -left-2 top-2 w-4 h-4 bg-primary-600 rounded-full"></div>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                        <span className="text-sm text-gray-600">{formatDateRange(edu.startDate, edu.endDate)}</span>
                      </div>
                      <p className="text-gray-700 font-medium mb-1">{edu.institution}</p>
                      <p className="text-gray-600 text-sm">{edu.field}</p>
                      {edu.grade && <p className="text-gray-600 text-sm">Grade: {edu.grade}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b pb-1">Projects</h2>
                <div className="space-y-4">
                  {projects.map((project, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">{project.name}</h3>
                        {project.startDate && (
                          <span className="text-sm text-gray-600">
                            {formatDateRange(project.startDate, project.endDate)}
                          </span>
                        )}
                      </div>
                      {project.description && <p className="text-gray-600 mb-2">{project.description}</p>}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:underline text-sm"
                        >
                          View Project →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ResumePreview = ({ data, template = 'classic' }) => {
  const TemplateComponent = template === 'modern' ? ModernTemplate : ClassicTemplate;

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <TemplateComponent data={data} />
      </div>
    </div>
  );
};

export default ResumePreview;