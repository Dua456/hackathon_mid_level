import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Eye, Edit3, Download, Trash2, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import { db } from '../services/firestore';
import { collection, getDocs, query, where, orderBy, deleteDoc, doc } from 'firebase/firestore';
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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Welcome back, {currentUser?.email?.split('@')[0]}</h1>
            <p className="text-gray-400 mt-1">Manage your resumes and create new ones</p>
          </div>
          <button
            onClick={handleCreateResume}
            className="mt-4 sm:mt-0 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            <Plus className="h-5 w-5 mr-2 inline" />
            Create New Resume
          </button>
        </div>

        {error && (
          <div className="glass-dark backdrop-blur-xl border border-red-500/30 rounded-2xl p-4 mb-6">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center min-h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-12 glass-dark backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-medium text-gray-200 mb-2">No resumes yet</h3>
            <p className="text-gray-500 mb-6">Get started by creating your first resume</p>
            <button
              onClick={handleCreateResume}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <Plus className="h-5 w-5 mr-2 inline" />
              Create Your First Resume
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume, index) => (
              <div key={resume.id} className="glass-dark backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                <div className="flex justify-between items-start pb-4">
                  <div className="flex-1">
                    <div className="flex items-center text-gray-200 mb-2">
                      <FileText className="h-5 w-5 mr-2 text-indigo-400" />
                      <h3 className="font-semibold text-lg">{resume.title}</h3>
                    </div>
                    <div className="flex items-center text-sm text-gray-400">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>Last updated: {resume.updatedAt?.toDate ? resume.updatedAt.toDate().toLocaleDateString() : 'N/A'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm border border-indigo-500/30">
                    {resume.template || 'Classic'}
                  </span>
                </div>

                <div className="flex justify-between pt-4 border-t border-white/10">
                  <button
                    onClick={() => handleViewResume(resume.id)}
                    className="flex items-center px-3 py-2 text-gray-300 hover:text-white transition-colors duration-300 glass-hover glass rounded-lg"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </button>
                  <button
                    onClick={() => navigate(`/create-resume?resumeId=${resume.id}`)}
                    className="flex items-center px-3 py-2 text-gray-300 hover:text-white transition-colors duration-300 glass-hover glass rounded-lg"
                  >
                    <Edit3 className="h-4 w-4 mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteResume(resume.id, resume.title)}
                    className="flex items-center px-3 py-2 text-red-400 hover:text-red-300 transition-colors duration-300 glass-hover glass rounded-lg"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;