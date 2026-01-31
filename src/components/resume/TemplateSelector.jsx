import React from 'react';
import Card from '../ui/Card';

const TemplateSelector = ({ selectedTemplate, onSelectTemplate }) => {
  const templates = [
    {
      id: 'classic',
      name: 'Classic',
      description: 'Professional and clean design',
      preview: (
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="bg-white p-3 rounded border">
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 bg-gray-100 rounded w-3/4 mb-1"></div>
            <div className="h-3 bg-gray-100 rounded w-1/2"></div>
          </div>
        </div>
      )
    },
    {
      id: 'modern',
      name: 'Modern',
      description: 'Contemporary and stylish design',
      preview: (
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="bg-white p-3 rounded border border-blue-200">
            <div className="h-4 bg-blue-200 rounded mb-2"></div>
            <div className="h-3 bg-blue-100 rounded w-3/4 mb-1"></div>
            <div className="h-3 bg-blue-100 rounded w-1/2"></div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold gradient-text mb-6">Choose Template</h3>
      <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`flex-shrink-0 w-80 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
              selectedTemplate === template.id
                ? 'ring-2 ring-indigo-500'
                : ''
            }`}
            onClick={() => onSelectTemplate(template.id)}
          >
            <div className={`glass-dark backdrop-blur-xl border rounded-2xl p-6 transition-all duration-300 ${
              selectedTemplate === template.id
                ? 'border-indigo-500 bg-indigo-500/10'
                : 'border-white/10 hover:border-white/20'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-gray-200 text-lg">{template.name}</h4>
                  <p className="text-sm text-gray-400 mt-1">{template.description}</p>
                </div>
              </div>
              <div className="flex justify-center">
                {template.preview}
              </div>
              {selectedTemplate === template.id && (
                <div className="mt-4 flex justify-center">
                  <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;