import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Eye, Edit3, Download, Trash2, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { db } from '../services/firestore';
import { collection, getDocs, query, where, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

function Dashboard() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    fetchResumes();
  }, [currentUser, navigate]);

  const fetchResumes = async () => {
    try {
      const q = query(
        collection(db, 'users', currentUser.uid, 'resumes'),
        orderBy('updatedAt', 'desc')
      );
      const querySnapshot = await getDocs(q);

      const resumesData = [];
      querySnapshot.forEach((doc) => {
        resumesData.push({
          id: doc.id,
          ...doc.data()
        });
      });

      setResumes(resumesData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching resumes:', error);
      setError('Failed to load resumes');
      setLoading(false);
      toast.error('Failed to load resumes');
    }
  };

  const handleCreateResume = () => {
    navigate('/create-resume');
  };

  const handleViewResume = (id) => {
    navigate(`/resume/${id}`);
  };

  const handleDeleteResume = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'users', currentUser.uid, 'resumes', id));
      setResumes(resumes.filter(resume => resume.id !== id));
      toast.success('Resume deleted successfully');
    } catch (error) {
      console.error('Error deleting resume:', error);
      toast.error('Failed to delete resume');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, {currentUser?.email?.split('@')[0]}</h1>
            <p className="text-gray-600 mt-1">Manage your resumes and create new ones</p>
          </div>
          <Button
            onClick={handleCreateResume}
            className="mt-4 sm:mt-0 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create New Resume
          </Button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center min-h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No resumes yet</h3>
            <p className="text-gray-600 mb-6">Get started by creating your first resume</p>
            <Button
              onClick={handleCreateResume}
              className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Your First Resume
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume, index) => (
              <motion.div
                key={resume.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="resume-card group hover:shadow-lg transition-all duration-300">
                  <Card.Header className="flex justify-between items-start pb-2">
                    <div className="flex-1">
                      <Card.Title className="flex items-center text-gray-900">
                        <FileText className="h-5 w-5 mr-2 text-primary-600" />
                        {resume.title}
                      </Card.Title>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Last updated: {resume.updatedAt?.toDate ? resume.updatedAt.toDate().toLocaleDateString() : 'N/A'}</span>
                      </div>
                    </div>
                  </Card.Header>
                  <Card.Content>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                        {resume.template || 'Classic'}
                      </span>
                    </div>
                  </Card.Content>

                  <div className="flex justify-between pt-4 border-t border-gray-100">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewResume(resume.id)}
                      className="flex items-center"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/create-resume?resumeId=${resume.id}`)}
                      className="flex items-center"
                    >
                      <Edit3 className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteResume(resume.id, resume.title)}
                      className="flex items-center text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;