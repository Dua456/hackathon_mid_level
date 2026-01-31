import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, Download, Eye, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import ResumeForm from '../components/resume/ResumeForm';
import TemplateSelector from '../components/resume/TemplateSelector';
import { db } from '../services/firestore';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const CreateResume = () => {
  const [formData, setFormData] = useState({
    title: 'My Resume',
    template: 'classic',
    personalInfo: {
      fullName: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      photo: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    projects: []
  });
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleSave = async () => {
    if (!currentUser) {
      toast.error('Please log in to save your resume');
      return;
    }

    setIsSaving(true);
    try {
      const resumeId = Date.now().toString(); // Generate unique ID
      await setDoc(doc(db, 'users', currentUser.uid, 'resumes', resumeId), {
        ...formData,
        userId: currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      toast.success('Resume saved successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error saving resume:', error);
      toast.error('Failed to save resume');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTemplateChange = (templateId) => {
    setFormData({
      ...formData,
      template: templateId
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center text-gray-300 hover:text-white mr-6 transition-colors duration-300 glass-hover glass"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </button>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Create Resume</h1>
              <p className="text-gray-400 mt-1">Build your professional resume step by step</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="lg" onClick={handleSave} disabled={isSaving}>
              <Save className="h-5 w-5 mr-2" />
              {isSaving ? 'Saving...' : 'Save Draft'}
            </Button>
            <Button variant="primary" size="lg" onClick={handleSave} disabled={isSaving}>
              <Download className="h-5 w-5 mr-2" />
              Save & Continue
            </Button>
          </div>
        </div>

        <div className="glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass p-6 mb-6">
          <TemplateSelector
            selectedTemplate={formData.template}
            onSelectTemplate={handleTemplateChange}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <div className="glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass p-6 sticky top-24">
              <ResumeForm
                formData={formData}
                onDataChange={setFormData}
                onSave={handleSave}
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass p-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-8 transform scale-80 origin-top mx-auto max-w-[210mm] shadow-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{formData.personalInfo.fullName || 'Your Name'}</h2>
                  <p className="text-gray-600 dark:text-gray-300">{formData.personalInfo.title || 'Professional Title'}</p>
                </div>

                {formData.summary && (
                  <section className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mb-3">Summary</h3>
                    <p className="text-gray-700 dark:text-gray-300">{formData.summary}</p>
                  </section>
                )}

                {formData.experience.length > 0 && (
                  <section className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mb-3">Experience</h3>
                    {formData.experience.map((exp, index) => (
                      <div key={index} className="mb-3">
                        <div className="flex justify-between items-start">
                          <h4 className="font-medium text-gray-900 dark:text-white">{exp.position}</h4>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{exp.startDate} - {exp.endDate}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{exp.company}</p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{exp.description}</p>
                      </div>
                    ))}
                  </section>
                )}

                {formData.education.length > 0 && (
                  <section className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mb-3">Education</h3>
                    {formData.education.map((edu, index) => (
                      <div key={index} className="mb-3">
                        <div className="flex justify-between items-start">
                          <h4 className="font-medium text-gray-900 dark:text-white">{edu.degree}</h4>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{edu.startDate} - {edu.endDate}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{edu.school}</p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{edu.description}</p>
                      </div>
                    ))}
                  </section>
                )}

                {formData.skills.length > 0 && (
                  <section className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mb-3">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <div className="fixed bottom-8 right-8 flex flex-col space-y-3 glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass p-3">
                <button className="p-3 glass-hover glass rounded-xl text-gray-300 hover:text-white transition-colors duration-300">
                  <Download className="h-5 w-5" />
                </button>
                <button className="p-3 glass-hover glass rounded-xl text-gray-300 hover:text-white transition-colors duration-300">
                  <Eye className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateResume;