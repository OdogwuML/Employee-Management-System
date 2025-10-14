'use client'
import React, { useState, useEffect,useRef, useCallback } from 'react';
import { Camera, Upload, Users, Calendar, CheckCircle, XCircle, Clock, UserPlus, FileText, Home, Settings, LogOut, User, Building, Briefcase } from 'lucide-react';
import Webcam from 'react-webcam';

const API_BASE_URL = 'http://localhost:5000/api';
// Leave Management Component
export default function LeaveManagement(){
  const [activeSection, setActiveSection] = useState('request');
  const [leaveRequest, setLeaveRequest] = useState({
    employeeId: '',
    startDate: '',
    endDate: '',
    reason: '',
    type: 'annual'
  });
  const [checkId, setCheckId] = useState('');
  const [leaveStatus, setLeaveStatus] = useState(null);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch leave status when checkId changes
  useEffect(() => {
    if (checkId) {
      const fetchLeaveStatus = async () => {
        setLoading(true);
        setError(null);
        setLeaveStatus(null);
        try {
          const response = await fetch(`${API_BASE_URL}/leave/status/${checkId}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          });
          const data = await response.json();
          if (data.success) {
            setLeaveStatus(data.leave_requests);
            setError(null);
          } else {
            setError(data.message);
            setLeaveStatus(null);
          }
        } catch (err) {
          setError('Failed to fetch leave status');
          setLeaveStatus(null);
          console.error('Error fetching leave status:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchLeaveStatus();
    }
    else {
      // Clear everything when checkId is empty
      setError(null);
      setLeaveStatus(null);
      setLoading(false);
    }
  }, [checkId]);

  // Handle input changes for leave request form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLeaveRequest((prev) => ({ ...prev, [name]: value }));
  };

  // Submit leave request to API
  const handleLeaveRequest = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSubmissionResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/leave/request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee_id: leaveRequest.employeeId,
          leave_type: leaveRequest.type,
          start_date: leaveRequest.startDate,
          end_date: leaveRequest.endDate,
          reason: leaveRequest.reason
        })
      });
      const data = await response.json();
      setSubmissionResult({
        success: data.success,
        message: data.message,
        requestId: data.request_id
      });

      if (data.success) {
        // Reset form
        setLeaveRequest({
          employeeId: '',
          startDate: '',
          endDate: '',
          reason: '',
          type: 'annual'
        });
      }
    } catch (err) {
      setError('Failed to submit leave request');
      console.error('Error submitting leave request:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Leave Management</h2>
        <p className="text-gray-600">Request a leave or check your leave status</p>
      </div>

      {/* Tabs for switching between request and status check */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={() => setActiveSection('request')}
          className={`px-4 py-2 font-medium rounded-md ${
            activeSection === 'request' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
          }`}
        >
          Request Leave
        </button>
        <button
          onClick={() => setActiveSection('status')}
          className={`px-4 py-2 font-medium rounded-md ${
            activeSection === 'status' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
          }`}
        >
          Check Status
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        {activeSection === 'request' ? (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Submit Leave Request</h3>
            <form onSubmit={handleLeaveRequest} className="space-y-4">
              <div>
                <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700">
                  Employee ID
                </label>
                <input
                  type="text"
                  id="employeeId"
                  name="employeeId"
                  value={leaveRequest.employeeId}
                  onChange={handleInputChange}
                  className="mt-1 block w-full text-black border border-gray-300 rounded-md p-2"
                  required
                />
              </div>
              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                  Leave Type
                </label>
                <select
                  id="type"
                  name="type"
                  value={leaveRequest.type}
                  onChange={handleInputChange}
                  className="mt-1 block w-full text-black border border-gray-300 rounded-md p-2"
                  required
                >
                  <option value="annual">Annual</option>
                  <option value="sick">Sick</option>
                  <option value="emergency">Emergency</option>
                  <option value="personal">Personal</option>
                </select>
              </div>
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
                  Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={leaveRequest.startDate}
                  onChange={handleInputChange}
                  className="mt-1 block w-full text-black border border-gray-300 rounded-md p-2"
                  required
                />
              </div>
              <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">
                  End Date
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={leaveRequest.endDate}
                  onChange={handleInputChange}
                  className="mt-1 block w-full text-black border border-gray-300 rounded-md p-2"
                  required
                />
              </div>
              <div>
                <label htmlFor="reason" className="block text-sm font-medium text-gray-700">
                  Reason
                </label>
                <textarea
                  id="reason"
                  name="reason"
                  value={leaveRequest.reason}
                  onChange={handleInputChange}
                  className="mt-1 block w-full text-black border border-gray-300 rounded-md p-2"
                  rows="4"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium disabled:opacity-50 flex items-center space-x-2"
              >
                <span>{loading ? 'Submitting...' : 'Submit Request'}</span>
              </button>
            </form>

            {/* Submission Result */}
            {submissionResult && (
              <div
                className={`mt-4 rounded-lg p-4 ${
                  submissionResult.success
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}
              >
                <div className="flex items-center space-x-2">
                  {submissionResult.success ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                  <span
                    className={`font-medium ${
                      submissionResult.success ? 'text-green-800' : 'text-red-800'
                    }`}
                  >
                    {submissionResult.success ? 'Success!' : 'Error'}
                  </span>
                </div>
                <p
                  className={`mt-1 ${
                    submissionResult.success ? 'text-green-700' : 'text-red-700'
                  }`}
                >
                  {submissionResult.message}
                  {submissionResult.requestId && (
                    <span> Request ID: {submissionResult.requestId}</span>
                  )}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Check Leave Status</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="checkId" className="block text-sm font-medium text-gray-700">
                  Employee ID
                </label>
                <input
                  type="text"
                  id="checkId"
                  value={checkId}
                  onChange={(e) => setCheckId(e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
              </div>

              {loading && <p className="text-gray-600">Loading...</p>}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <XCircle className="h-5 w-5 text-red-600" />
                    <span className="font-medium text-red-800">Error</span>
                  </div>
                  <p className="mt-1 text-red-700">{error}</p>
                </div>
              )}
              {leaveStatus && (
                <div className="mt-4">
                  <h4 className="text-md font-medium text-gray-900">Leave Requests</h4>
                  {leaveStatus.length === 0 ? (
                    <p className="text-gray-600">No leave requests found.</p>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {leaveStatus.map((request) => (
                        <li
                          key={request.request_id}
                          className="border border-gray-200 rounded-md p-3"
                        >
                          <p>
                            <strong>Type:</strong> {request.leave_type}
                          </p>
                          <p>
                            <strong>Start Date:</strong> {request.start_date}
                          </p>
                          <p>
                            <strong>End Date:</strong> {request.end_date}
                          </p>
                          <p>
                            <strong>Status:</strong> {request.status}
                          </p>
                          {request.reason && (
                            <p>
                              <strong>Reason:</strong> {request.reason}
                            </p>
                          )}
                          {request.rejection_reason && (
                            <p>
                              <strong>Rejection Reason:</strong> {request.rejection_reason}
                            </p>
                          )}
                          <p>
                            <strong>Submitted:</strong> {new Date(request.submitted_at).toLocaleString()}
                          </p>
                          {request.approved_at && (
                            <p>
                              <strong>Approved:</strong> {new Date(request.approved_at).toLocaleString()}
                            </p>
                          )}
                          {request.approved_by && (
                            <p>
                              <strong>Approved By:</strong> {request.approved_by}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};