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
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center text-gray-600 hover:text-gray-900 mr-6"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Create Resume</h1>
              <p className="text-gray-600 mt-1">Build your professional resume step by step</p>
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

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <TemplateSelector
            selectedTemplate={formData.template}
            onSelectTemplate={handleTemplateChange}
          />
        </div>

        <ResumeForm
          formData={formData}
          onDataChange={setFormData}
          onSave={handleSave}
        />
      </div>
    </div>
  );
};

export default CreateResume;