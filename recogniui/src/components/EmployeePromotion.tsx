'use client'
import React, { useState } from 'react';
import { CheckCircle, XCircle, TrendingUp, TrendingDown, Users, Award } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

export default function EmployeePromotionManagement() {
  const [activeSection, setActiveSection] = useState('check');
  
  // Employee Check Section
  const [checkId, setCheckId] = useState('');
  const [promotionStatus, setPromotionStatus] = useState(null);
  const [checkLoading, setCheckLoading] = useState(false);
  const [checkError, setCheckError] = useState(null);

  // Admin Section
  const [adminForm, setAdminForm] = useState({
    employeeId: '',
    newPosition: '',
    effectiveDate: '',
    reason: '',
    promotionType: 'promotion'
  });
  const [adminResult, setAdminResult] = useState(null);
  const [adminLoading, setAdminLoading] = useState(false);
  const [allPromotions, setAllPromotions] = useState(null);
  const [promotionsLoading, setPromotionsLoading] = useState(false);

  // Check promotion status
  const handleCheckPromotion = async () => {
    if (!checkId.trim()) {
      setCheckError('Please enter an employee ID');
      return;
    }

    setCheckLoading(true);
    setCheckError(null);
    setPromotionStatus(null);

    try {
      const response = await fetch(`${API_BASE_URL}/promotion/status/${checkId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      
      if (data.success) {
        setPromotionStatus(data);
        setCheckError(null);
      } else {
        setCheckError(data.message);
        setPromotionStatus(null);
      }
    } catch (err) {
      setCheckError('Failed to fetch promotion status');
      setPromotionStatus(null);
      console.error('Error:', err);
    } finally {
      setCheckLoading(false);
    }
  };

  // Handle admin form input
  const handleAdminInputChange = (e) => {
    const { name, value } = e.target;
    setAdminForm((prev) => ({ ...prev, [name]: value }));
  };

  // Submit promotion
  const handleSubmitPromotion = async () => {
    if (!adminForm.employeeId || !adminForm.newPosition) {
      setAdminResult({
        success: false,
        message: 'Employee ID and new position are required'
      });
      return;
    }

    setAdminLoading(true);
    setAdminResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/promotion/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee_id: adminForm.employeeId,
          new_position: adminForm.newPosition,
          effective_date: adminForm.effectiveDate,
          reason: adminForm.reason,
          promotion_type: adminForm.promotionType
        })
      });
      const data = await response.json();
      setAdminResult(data);

      if (data.success) {
        setAdminForm({
          employeeId: '',
          newPosition: '',
          effectiveDate: '',
          reason: '',
          promotionType: 'promotion'
        });
        // Refresh promotions list
        fetchAllPromotions();
      }
    } catch (err) {
      setAdminResult({
        success: false,
        message: 'Failed to submit promotion'
      });
      console.error('Error:', err);
    } finally {
      setAdminLoading(false);
    }
  };

  // Fetch all promotions for admin view
  const fetchAllPromotions = async () => {
    setPromotionsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/promotion/all?limit=20`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        setAllPromotions(data.promotions);
      }
    } catch (err) {
      console.error('Error fetching promotions:', err);
    } finally {
      setPromotionsLoading(false);
    }
  };

  // Load promotions when admin section is opened
  React.useEffect(() => {
    if (activeSection === 'admin') {
      fetchAllPromotions();
    }
  }, [activeSection]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Promotion Management</h2>
        <p className="text-gray-600">Check promotion status or manage employee promotions</p>
      </div>

      <div className="flex justify-center space-x-4">
        <button
          onClick={() => setActiveSection('check')}
          className={`px-4 py-2 font-medium rounded-md ${
            activeSection === 'check' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
          }`}
        >
          Check Status
        </button>
        {/* <button
          onClick={() => setActiveSection('admin')}
          className={`px-4 py-2 font-medium rounded-md ${
            activeSection === 'admin' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
          }`}
        >
          Admin Panel
        </button> */}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        {activeSection === 'check' ? (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Check Promotion Status</h3>
            
            <div>
              <label htmlFor="checkId" className="block text-sm font-medium text-gray-700 mb-2">
                Employee ID
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  id="checkId"
                  value={checkId}
                  onChange={(e) => setCheckId(e.target.value)}
                  className="flex-1 px-3 py-2 text-black border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your employee ID"
                />
                <button
                  onClick={handleCheckPromotion}
                  disabled={checkLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium disabled:opacity-50"
                >
                  {checkLoading ? 'Checking...' : 'Check'}
                </button>
              </div>
            </div>

            {checkError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <XCircle className="h-5 w-5 text-red-600" />
                  <span className="font-medium text-red-800">Error</span>
                </div>
                <p className="mt-1 text-red-700">{checkError}</p>
              </div>
            )}

            {promotionStatus && (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">Employee Information</h4>
                  <p className="text-blue-800"><strong>Name:</strong> {promotionStatus.employee_name}</p>
                  <p className="text-blue-800"><strong>Current Position:</strong> {promotionStatus.current_position}</p>
                  <p className="text-blue-800"><strong>Department:</strong> {promotionStatus.department}</p>
                </div>

                {promotionStatus.promotions && promotionStatus.promotions.length > 0 ? (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Promotion History</h4>
                    <ul className="space-y-2">
                      {promotionStatus.promotions.map((promo, index) => (
                        <li key={index} className="border border-gray-200 rounded-md p-3">
                          <div className="flex items-center space-x-2 mb-2">
                            {promo.promotion_type === 'promotion' ? (
                              <TrendingUp className="h-5 w-5 text-green-600" />
                            ) : (
                              <TrendingDown className="h-5 w-5 text-orange-600" />
                            )}
                            <span className={`font-medium ${
                              promo.promotion_type === 'promotion' ? 'text-green-800' : 'text-orange-800'
                            }`}>
                              {promo.promotion_type === 'promotion' ? 'Promotion' : 'Role Change'}
                            </span>
                          </div>
                          <p className="text-gray-800"><strong>New Position:</strong> {promo.new_position}</p>
                          <p className="text-gray-800"><strong>Effective Date:</strong> {promo.effective_date || 'Immediate'}</p>
                          {promo.reason && (
                            <p className="text-gray-800"><strong>Reason:</strong> {promo.reason}</p>
                          )}
                          <p className="text-gray-600 text-sm">
                            <strong>Submitted:</strong> {new Date(promo.created_at).toLocaleString()}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                    <Award className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">No promotions or role changes on record</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Submit Promotion/Role Change</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Employee ID *
                  </label>
                  <input
                    type="text"
                    name="employeeId"
                    value={adminForm.employeeId}
                    onChange={handleAdminInputChange}
                    className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Position *
                  </label>
                  <input
                    type="text"
                    name="newPosition"
                    value={adminForm.newPosition}
                    onChange={handleAdminInputChange}
                    className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Change Type
                  </label>
                  <select
                    name="promotionType"
                    value={adminForm.promotionType}
                    onChange={handleAdminInputChange}
                    className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="promotion">Promotion</option>
                    <option value="demotion">Demotion</option>
                    <option value="lateral">Lateral Move</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Effective Date
                  </label>
                  <input
                    type="date"
                    name="effectiveDate"
                    value={adminForm.effectiveDate}
                    onChange={handleAdminInputChange}
                    className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reason/Notes
                </label>
                <textarea
                  name="reason"
                  value={adminForm.reason}
                  onChange={handleAdminInputChange}
                  rows="3"
                  className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                onClick={handleSubmitPromotion}
                disabled={adminLoading}
                className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                <Users className="h-5 w-5" />
                <span>{adminLoading ? 'Submitting...' : 'Submit Promotion'}</span>
              </button>
            </div>

            {adminResult && (
              <div className={`rounded-lg p-4 ${
                adminResult.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center space-x-2">
                  {adminResult.success ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                  <span className={`font-medium ${adminResult.success ? 'text-green-800' : 'text-red-800'}`}>
                    {adminResult.success ? 'Success!' : 'Error'}
                  </span>
                </div>
                <p className={`mt-1 ${adminResult.success ? 'text-green-700' : 'text-red-700'}`}>
                  {adminResult.message}
                </p>
              </div>
            )}

            <div className="border-t pt-6">
              <h4 className="font-semibold text-gray-900 mb-4">Recent Promotions</h4>
              {promotionsLoading ? (
                <p className="text-gray-600">Loading...</p>
              ) : allPromotions && allPromotions.length > 0 ? (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {allPromotions.map((promo) => (
                    <div key={promo.id} className="border border-gray-200 rounded-md p-3 text-sm">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-900">{promo.employee_name}</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          promo.promotion_type === 'promotion' ? 'bg-green-100 text-green-800' :
                          promo.promotion_type === 'demotion' ? 'bg-red-100 text-red-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {promo.promotion_type}
                        </span>
                      </div>
                      <p className="text-gray-700">
                        <strong>ID:</strong> {promo.employee_id} | 
                        <strong> New Position:</strong> {promo.new_position}
                      </p>
                      <p className="text-gray-600 text-xs mt-1">
                        {new Date(promo.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No promotions recorded yet</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}