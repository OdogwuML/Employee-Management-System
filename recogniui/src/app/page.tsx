'use client'
import React, { useState, useEffect,useRef, useCallback } from 'react';
import { Camera, Upload, Users, Calendar, CheckCircle, XCircle, Clock, UserPlus, FileText, Home, Settings, LogOut, User, Building, Briefcase } from 'lucide-react';
import Webcam from 'react-webcam';
import EmployeeAttendance from '@/components/EmployeeAttendance';
import EmployeeList from '@/components/EmployeeList';
import EmployeeRegistration from '@/components/EmployeeRegistration';
import LeaveAdministration from '@/components/LeaveAdministration';
import LeaveManagement from '@/components/LeaveManagement';
import EmployeePromotionManagement from '@/components/EmployeePromotion';
import PromotionManagement from '@/components/AdminPromotion';

// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Main App Component
const AttendanceApp = () => {
  const [activeTab, setActiveTab] = useState('employee');
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Building className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-semibold text-gray-900">
                Employee Attendance System
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsAdmin(!isAdmin)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isAdmin 
                    ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                {isAdmin ? 'Switch to Employee' : 'Admin Login'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Tab Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {!isAdmin ? (
              <>
                <TabButton 
                  active={activeTab === 'employee'} 
                  onClick={() => setActiveTab('employee')}
                  icon={<Clock className="h-4 w-4" />}
                >
                  Attendance
                </TabButton>
                <TabButton 
                  active={activeTab === 'leave'} 
                  onClick={() => setActiveTab('leave')}
                  icon={<Calendar className="h-4 w-4" />}
                >
                  Leave Management
                </TabButton>
                <TabButton
                  active={activeTab == 'employee-promotion'}
                  onClick={() => setActiveTab('employee-promotion')}
                  icon={<Users className="h-4 w-4" />}
                  > Check Promotion</TabButton>
              </>
            ) : (
              <>
                <TabButton 
                  active={activeTab === 'register'} 
                  onClick={() => setActiveTab('register')}
                  icon={<UserPlus className="h-4 w-4" />}
                >
                  Register Employee
                </TabButton>
                <TabButton 
                  active={activeTab === 'employees'} 
                  onClick={() => setActiveTab('employees')}
                  icon={<Users className="h-4 w-4" />}
                >
                  Employees
                </TabButton>
                <TabButton 
                  active={activeTab === 'leave-admin'} 
                  onClick={() => setActiveTab('leave-admin')}
                  icon={<FileText className="h-4 w-4" />}
                >
                  Leave Requests
                </TabButton>
                 <TabButton 
                  active={activeTab === 'admin-promotion'} 
                  onClick={() => setActiveTab('admin-promotion')}
                  icon={<Users className="h-4 w-4" />}
                >
                  Promote
                </TabButton>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isAdmin ? (
          <>
            {activeTab === 'employee' && <EmployeeAttendance />}
            {activeTab === 'leave' && <LeaveManagement />}
            {activeTab == 'employee-promotion' && <EmployeePromotionManagement />}
          </>
        ) : (
          <>
            {activeTab === 'register' && <EmployeeRegistration />}
            {activeTab === 'employees' && <EmployeeList />}
            {activeTab === 'leave-admin' && <LeaveAdministration />}
            {activeTab == 'admin-promotion' && <PromotionManagement />}
          </>
        )}
      </div>
    </div>
  );
};

// Tab Button Component
const TabButton = ({ children, active, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
      active
        ? 'border-blue-500 text-blue-600'
        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
    }`}
  >
    {icon}
    <span>{children}</span>
  </button>
);






export default AttendanceApp;