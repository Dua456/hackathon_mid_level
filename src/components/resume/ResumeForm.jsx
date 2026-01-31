import React, { useState, useEffect, Fragment } from 'react';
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
    <div className="space-y-6">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold gradient-text">Build Your Resume</h2>
        <div className="flex items-center space-x-2">
          {tabs.map((tab, index) => {
            const isActive = activeTab === tab.id;
            const isCompleted = index < tabs.findIndex(t => t.id === activeTab);

            return (
              <Fragment key={tab.id}>
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? 'bg-indigo-500 text-white scale-110'
                      : isCompleted
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-600 text-gray-300'
                  }`}>
                    <tab.icon className="h-5 w-5" />
                  </div>
                  <span className={`text-xs mt-2 text-center ${isActive ? 'text-white font-medium' : 'text-gray-400'}`}>
                    {tab.label}
                  </span>
                </div>
                {index < tabs.length - 1 && (
                  <div className={`h-0.5 w-12 ${isCompleted ? 'bg-indigo-500' : 'bg-gray-600'}`}></div>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>

      {/* Accordion Sections */}
      <div className="space-y-4">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <div
              key={tab.id}
              className={`glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass transition-all duration-300 ${
                isActive ? 'scale-100' : 'scale-100'
              }`}
            >
              <button
                onClick={() => setActiveTab(tab.id)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 rounded-2xl transition-all duration-300"
              >
                <div className="flex items-center">
                  <tab.icon className="h-6 w-6 mr-3 text-indigo-400" />
                  <span className="text-lg font-semibold text-gray-200">{tab.label}</span>
                </div>
                <div className={`transform transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {isActive && (
                <div className="px-6 pb-6 border-t border-white/10 pt-6">
                  {tab.id === 'personal' && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-gray-200">Personal Information</h3>

                      {/* Photo Upload */}
                      <div className="mb-6">
                        {formData.personalInfo.photo ? (
                          <div className="relative inline-block">
                            <img
                              src={formData.personalInfo.photo}
                              alt="Profile"
                              className="w-24 h-24 rounded-full object-cover border-4 border-white/20 glass"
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
                              dragActive ? 'border-indigo-500 bg-indigo-500/10' : 'border-gray-500 hover:border-indigo-400'
                            }`}
                            onDragOver={(e) => {
                              e.preventDefault();
                              setDragActive(true);
                            }}
                            onDragLeave={() => setDragActive(false)}
                            onDrop={handleDrop}
                          >
                            <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-400 mb-1">Drag & drop your photo here</p>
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
                              className="inline-block mt-2 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 cursor-pointer transition-colors"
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

                  {tab.id === 'summary' && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-gray-200">Professional Summary</h3>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Summary</label>
                        <textarea
                          value={formData.summary || ''}
                          onChange={(e) => onDataChange({ ...formData, summary: e.target.value })}
                          placeholder="A brief summary of your professional background and career goals..."
                          rows={6}
                          className="w-full px-4 py-3 glass-dark backdrop-blur-xl border border-white/20 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200/20 transition-colors resize-none text-white"
                        />
                      </div>
                    </div>
                  )}

                  {tab.id === 'experience' && (
                    <EditSection
                      section="experience"
                      data={formData.experience || []}
                      onDataChange={(experience) => onDataChange({ ...formData, experience })}
                      title="Work Experience"
                      icon={Briefcase}
                    />
                  )}

                  {tab.id === 'education' && (
                    <EditSection
                      section="education"
                      data={formData.education || []}
                      onDataChange={(education) => onDataChange({ ...formData, education })}
                      title="Education"
                      icon={GraduationCap}
                    />
                  )}

                  {tab.id === 'skills' && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-semibold text-gray-200">Skills</h3>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Skills (comma separated)</label>
                        <input
                          type="text"
                          value={formData.skills?.join(', ') || ''}
                          onChange={(e) => handleSkillsChange(e.target.value)}
                          placeholder="JavaScript, React, Node.js, Python..."
                          className="w-full px-4 py-3 glass-dark backdrop-blur-xl border border-white/20 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200/20 transition-colors text-white"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.skills?.map((skill, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm border border-indigo-500/30"
                          >
                            {skill}
                            <button
                              onClick={() => {
                                const newSkills = formData.skills.filter((_, i) => i !== index);
                                onDataChange({ ...formData, skills: newSkills });
                              }}
                              className="ml-2 text-indigo-300 hover:text-white"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {tab.id === 'projects' && (
                    <EditSection
                      section="projects"
                      data={formData.projects || []}
                      onDataChange={(projects) => onDataChange({ ...formData, projects })}
                      title="Projects"
                      icon={FileText}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Fixed Save Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-indigo-600 to-purple-600 p-4 shadow-2xl z-50">
        <div className="max-w-7xl mx-auto flex justify-end">
          <button
            onClick={onSave}
            className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Save Resume
          </button>
        </div>
      </div>
    </div>
  );
};


export default ResumeForm;