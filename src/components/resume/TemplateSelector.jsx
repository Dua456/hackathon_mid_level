import React from 'react';
import { Card } from '../ui/Card';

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
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Template</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((template) => (
          <Card
            key={template.id}
            className={`cursor-pointer transition-all ${
              selectedTemplate === template.id
                ? 'ring-2 ring-primary-500 bg-primary-50'
                : 'hover:shadow-md'
            }`}
            onClick={() => onSelectTemplate(template.id)}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">{template.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{template.description}</p>
              </div>
              <div className="flex-1 flex justify-end">
                {template.preview}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;