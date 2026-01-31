import React, { useState, useEffect } from 'react';
import { Upload, X, Calendar, MapPin, Briefcase, GraduationCap, Code, FileText, User } from 'lucide-react';
import Input from '../ui/Input';
import EditSection from './EditSection';

const ResumeForm = ({ formData, onDataChange, onSave }) => {
  const [activeTab, setActiveTab] = useState('personal');
  const [dragActive, setDragActive] = useState(false);

  const handlePersonalInfoChange = (field, value) => {
    onDataChange({
      ...formData,
      personalInfo: {
        ...formData.personalInfo,
        [field]: value
      }
    });
  };

  const handleSkillsChange = (value) => {
    const skills = value.split(',').map(skill => skill.trim()).filter(skill => skill);
    onDataChange({
      ...formData,
      skills
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handlePersonalInfoChange('photo', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handlePersonalInfoChange('photo', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    handlePersonalInfoChange('photo', '');
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'projects', label: 'Projects', icon: FileText }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Form Section */}
      <div className="lg:w-1/2 bg-white rounded-xl shadow-sm border border-gray-200 p-6 overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Edit Resume</h2>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: 'personal', label: 'Personal', icon: User },
              { id: 'summary', label: 'Summary', icon: FileText },
              { id: 'experience', label: 'Experience', icon: Briefcase },
              { id: 'education', label: 'Education', icon: GraduationCap },
              { id: 'skills', label: 'Skills', icon: Code },
              { id: 'projects', label: 'Projects', icon: FileText }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'personal' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>

                {/* Photo Upload */}
                <div className="mb-6">
                  {formData.personalInfo.photo ? (
                    <div className="relative inline-block">
                      <img
                        src={formData.personalInfo.photo}
                        alt="Profile"
                        className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                      />
                      <button
                        onClick={removePhoto}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                        dragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'
                      }`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragActive(true);
                      }}
                      onDragLeave={() => setDragActive(false)}
                      onDrop={handleDrop}
                    >
                      <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-1">Drag & drop your photo here</p>
                      <p className="text-xs text-gray-500">or</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                        id="photo-upload"
                      />
                      <label
                        htmlFor="photo-upload"
                        className="inline-block mt-2 px-4 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 cursor-pointer transition-colors"
                      >
                        Choose Photo
                      </label>
                    </div>
                  )}
                </div>

                <Input
                  label="Full Name"
                  value={formData.personalInfo.fullName || ''}
                  onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                  placeholder="John Doe"
                />
                <Input
                  label="Title/Position"
                  value={formData.personalInfo.title || ''}
                  onChange={(e) => handlePersonalInfoChange('title', e.target.value)}
                  placeholder="Senior Software Engineer"
                />
                <Input
                  label="Email"
                  type="email"
                  value={formData.personalInfo.email || ''}
                  onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                  placeholder="john.doe@email.com"
                />
                <Input
                  label="Phone"
                  value={formData.personalInfo.phone || ''}
                  onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                />
                <Input
                  label="Location"
                  value={formData.personalInfo.location || ''}
                  onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                  placeholder="San Francisco, CA"
                />
                <Input
                  label="Website/Portfolio"
                  value={formData.personalInfo.website || ''}
                  onChange={(e) => handlePersonalInfoChange('website', e.target.value)}
                  placeholder="https://johndoe.com"
                />
              </div>
            )}

            {activeTab === 'summary' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Summary</h3>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Summary</label>
                  <textarea
                    value={formData.summary || ''}
                    onChange={(e) => onDataChange({ ...formData, summary: e.target.value })}
                    placeholder="A brief summary of your professional background and career goals..."
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors resize-none"
                  />
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <EditSection
                section="experience"
                data={formData.experience || []}
                onDataChange={(experience) => onDataChange({ ...formData, experience })}
                title="Work Experience"
                icon={Briefcase}
              />
            )}

            {activeTab === 'education' && (
              <EditSection
                section="education"
                data={formData.education || []}
                onDataChange={(education) => onDataChange({ ...formData, education })}
                title="Education"
                icon={GraduationCap}
              />
            )}

            {activeTab === 'skills' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills</h3>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Skills (comma separated)</label>
                  <input
                    type="text"
                    value={formData.skills?.join(', ') || ''}
                    onChange={(e) => handleSkillsChange(e.target.value)}
                    placeholder="JavaScript, React, Node.js, Python..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.skills?.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                    >
                      {skill}
                      <button
                        onClick={() => {
                          const newSkills = formData.skills.filter((_, i) => i !== index);
                          onDataChange({ ...formData, skills: newSkills });
                        }}
                        className="ml-2 text-primary-600 hover:text-primary-800"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <EditSection
                section="projects"
                data={formData.projects || []}
                onDataChange={(projects) => onDataChange({ ...formData, projects })}
                title="Projects"
                icon={FileText}
              />
            )}
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="lg:w-1/2">
        <div className="bg-gray-100 rounded-xl p-4 h-full min-h-96">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Preview</h3>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {formData.personalInfo.fullName || 'Your Name'}
              </h1>
              <p className="text-lg text-gray-600 mb-4">
                {formData.personalInfo.title || 'Your Title'}
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 mb-6">
                {formData.personalInfo.email && <span>{formData.personalInfo.email}</span>}
                {formData.personalInfo.phone && <span>{formData.personalInfo.phone}</span>}
                {formData.personalInfo.location && <span>{formData.personalInfo.location}</span>}
              </div>
            </div>

            {formData.summary && (
              <section className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Summary</h4>
                <p className="text-gray-700 text-sm leading-relaxed">{formData.summary}</p>
              </section>
            )}

            {formData.experience && formData.experience.length > 0 && (
              <section className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Experience</h4>
                {formData.experience.slice(0, 2).map((exp, index) => (
                  <div key={index} className="mb-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{exp.position}</span>
                      <span className="text-gray-600">{exp.startDate} - {exp.endDate || 'Present'}</span>
                    </div>
                    <p className="text-sm text-gray-700">{exp.company}</p>
                    <p className="text-xs text-gray-600 mt-1">{exp.description}</p>
                  </div>
                ))}
              </section>
            )}

            {formData.education && formData.education.length > 0 && (
              <section className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Education</h4>
                {formData.education.slice(0, 2).map((edu, index) => (
                  <div key={index} className="mb-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{edu.degree}</span>
                      <span className="text-gray-600">{edu.startDate} - {edu.endDate || 'Present'}</span>
                    </div>
                    <p className="text-sm text-gray-700">{edu.institution}</p>
                    <p className="text-xs text-gray-600">{edu.field}</p>
                  </div>
                ))}
              </section>
            )}

            {formData.skills && formData.skills.length > 0 && (
              <section className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {formData.skills.slice(0, 8).map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                    >
                      {skill}
                    </span>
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


export default ResumeForm;