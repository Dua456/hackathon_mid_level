import React, { useState } from 'react';
import { Plus, Trash2, Calendar, MapPin, Briefcase, GraduationCap, Code, FileText } from 'lucide-react';
import Input from '../ui/Input';

const EditSection = ({ section, data, onDataChange, title, icon: Icon }) => {
  const [expanded, setExpanded] = useState(true);

  const handleInputChange = (index, field, value) => {
    const newData = [...data];
    newData[index] = { ...newData[index], [field]: value };
    onDataChange(newData);
  };

  const handleAddItem = () => {
    const newItem = {};
    switch (section) {
      case 'experience':
        newItem.company = '';
        newItem.position = '';
        newItem.startDate = '';
        newItem.endDate = '';
        newItem.description = '';
        break;
      case 'education':
        newItem.institution = '';
        newItem.degree = '';
        newItem.field = '';
        newItem.startDate = '';
        newItem.endDate = '';
        newItem.grade = '';
        break;
      case 'projects':
        newItem.name = '';
        newItem.description = '';
        newItem.link = '';
        newItem.startDate = '';
        newItem.endDate = '';
        break;
      default:
        break;
    }
    onDataChange([...data, newItem]);
  };

  const handleRemoveItem = (index) => {
    const newData = data.filter((_, i) => i !== index);
    onDataChange(newData);
  };

  const renderField = (item, index, field, label, type = 'text', placeholder = '') => (
    <Input
      label={label}
      value={item[field]}
      onChange={(e) => handleInputChange(index, field, e.target.value)}
      placeholder={placeholder}
      type={type}
    />
  );

  const renderDateField = (item, index, field, label) => (
    <Input
      label={label}
      value={item[field]}
      onChange={(e) => handleInputChange(index, field, e.target.value)}
      type="month"
      placeholder="YYYY-MM"
    />
  );

  const renderTextarea = (item, index, field, label, placeholder = '') => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <textarea
        value={item[field]}
        onChange={(e) => handleInputChange(index, field, e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors resize-none"
      />
    </div>
  );

  const renderItem = (item, index) => {
    switch (section) {
      case 'experience':
        return (
          <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-medium text-gray-900">Experience #{index + 1}</h4>
              <button
                onClick={() => handleRemoveItem(index)}
                className="text-red-600 hover:text-red-800 p-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {renderField(item, index, 'company', 'Company', 'text', 'Google, Microsoft, etc.')}
            {renderField(item, index, 'position', 'Position', 'text', 'Software Engineer')}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderDateField(item, index, 'startDate', 'Start Date')}
              {renderDateField(item, index, 'endDate', 'End Date')}
            </div>
            {renderTextarea(item, index, 'description', 'Description', 'Describe your responsibilities and achievements...')}
          </div>
        );
      case 'education':
        return (
          <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-medium text-gray-900">Education #{index + 1}</h4>
              <button
                onClick={() => handleRemoveItem(index)}
                className="text-red-600 hover:text-red-800 p-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {renderField(item, index, 'institution', 'Institution', 'text', 'Harvard University')}
            {renderField(item, index, 'degree', 'Degree', 'text', 'Bachelor of Science')}
            {renderField(item, index, 'field', 'Field of Study', 'text', 'Computer Science')}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderDateField(item, index, 'startDate', 'Start Date')}
              {renderDateField(item, index, 'endDate', 'End Date')}
            </div>
            {renderField(item, index, 'grade', 'Grade/GPA', 'text', '3.8/4.0')}
          </div>
        );
      case 'projects':
        return (
          <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-medium text-gray-900">Project #{index + 1}</h4>
              <button
                onClick={() => handleRemoveItem(index)}
                className="text-red-600 hover:text-red-800 p-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {renderField(item, index, 'name', 'Project Name', 'text', 'E-commerce Platform')}
            {renderTextarea(item, index, 'description', 'Description', 'Describe the project and your contributions...')}
            {renderField(item, index, 'link', 'Project Link', 'url', 'https://github.com/username/project')}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderDateField(item, index, 'startDate', 'Start Date')}
              {renderDateField(item, index, 'endDate', 'End Date')}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="mb-6">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between w-full p-4 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center">
          {Icon && <Icon className="h-5 w-5 mr-3 text-primary-600" />}
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        <span className="text-sm text-gray-500">
          {data.length} {data.length === 1 ? 'item' : 'items'}
        </span>
      </button>

      {expanded && (
        <div className="mt-4 space-y-4">
          {data.map(renderItem)}
          <button
            onClick={handleAddItem}
            className="flex items-center px-4 py-2 text-primary-600 hover:text-primary-700 border border-dashed border-gray-300 rounded-lg hover:border-primary-300 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add {title.replace('s', '')}
          </button>
        </div>
      )}
    </div>
  );
};

export default EditSection;