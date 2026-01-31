import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, Printer, ArrowLeft, Eye, Edit3, Share2 } from 'lucide-react';
import Button from '../components/ui/Button';
import ResumePreviewComponent from '../components/resume/ResumePreview';
import { db } from '../services/firestore';
import { doc, getDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import toast from 'react-hot-toast';

const ResumePreview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [resumeData, setResumeData] = useState(null);
  const [template, setTemplate] = useState('classic');
  const [loading, setLoading] = useState(true);

  // Simulate fetching resume data
  React.useEffect(() => {
    const fetchResume = async () => {
      if (currentUser) {
        try {
          const docRef = doc(db, 'users', currentUser.uid, 'resumes', id);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setResumeData(docSnap.data());
            setTemplate(docSnap.data().template || 'classic');
          } else {
            toast.error('Resume not found');
            navigate('/dashboard');
          }
        } catch (error) {
          console.error('Error fetching resume:', error);
          toast.error('Failed to load resume');
          navigate('/dashboard');
        } finally {
          setLoading(false);
        }
      } else {
        navigate('/login');
      }
    };

    // For demo purposes, let's set some sample data
    setResumeData({
      title: 'Sample Resume',
      template: 'modern',
      personalInfo: {
        fullName: 'John Doe',
        title: 'Senior Software Engineer',
        email: 'john.doe@email.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        website: 'https://johndoe.com',
        photo: ''
      },
      summary: 'Experienced software engineer with 5+ years of expertise in building scalable web applications using React, Node.js, and cloud technologies.',
      experience: [
        {
          company: 'Tech Company Inc.',
          position: 'Senior Software Engineer',
          startDate: '2022-01',
          endDate: 'present',
          description: 'Lead development of microservices architecture serving 1M+ users daily.'
        },
        {
          company: 'Startup XYZ',
          position: 'Software Engineer',
          startDate: '2020-06',
          endDate: '2021-12',
          description: 'Developed full-stack applications using React and Node.js.'
        }
      ],
      education: [
        {
          institution: 'Stanford University',
          degree: 'Master of Science',
          field: 'Computer Science',
          startDate: '2018-09',
          endDate: '2020-06',
          grade: '3.8/4.0'
        }
      ],
      skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes'],
      projects: [
        {
          name: 'E-commerce Platform',
          description: 'Built a full-stack e-commerce platform serving 10k+ monthly users.',
          link: 'https://github.com/johndoe/ecommerce',
          startDate: '2022-03',
          endDate: '2022-08'
        }
      ]
    });
    setLoading(false);
  }, [id, currentUser, navigate]);

  const generatePDF = async () => {
    const input = document.getElementById('resume-content');
    if (!input) return;

    try {
      const canvas = await html2canvas(input, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${resumeData?.title || 'resume'}.pdf`);

      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!resumeData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Resume not found</h2>
          <p className="text-gray-600 mb-4">The resume you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
        </div>
      </div>
    );
  }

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
              <h1 className="text-3xl font-bold gradient-text">{resumeData.title}</h1>
              <p className="text-gray-400 mt-1">View and download your resume</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="px-4 py-2 glass-dark backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white"
            >
              <option value="classic" className="bg-gray-800 text-white">Classic Template</option>
              <option value="modern" className="bg-gray-800 text-white">Modern Template</option>
            </select>
            <Button variant="outline" size="lg" onClick={handlePrint}>
              <Printer className="h-5 w-5 mr-2" />
              Print
            </Button>
            <Button variant="primary" size="lg" onClick={generatePDF}>
              <Download className="h-5 w-5 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        <div className="glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass p-8">
          <div id="resume-content" className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-12 max-w-[210mm] mx-auto">
            <ResumePreviewComponent data={resumeData} template={template} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;