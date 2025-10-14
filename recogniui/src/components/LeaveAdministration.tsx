'use client'
import React, { useState, useEffect,useRef, useCallback } from 'react';
import { Camera, Upload, Users, Calendar, CheckCircle, XCircle, Clock, UserPlus, FileText, Home, Settings, LogOut, User, Building, Briefcase } from 'lucide-react';
import Webcam from 'react-webcam';
// Leave Administration Component

const API_BASE_URL = 'http://localhost:5000/api';
export default function LeaveAdministration(){
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [actionResult, setActionResult] = useState(null);

  // Fetch leave requests on mount and when filterStatus changes
  useEffect(() => {
    const fetchLeaveRequests = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `${API_BASE_URL}/leave/admin${filterStatus !== 'all' ? `?status=${filterStatus}` : ''}`,
          {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          }
        );
        const data = await response.json();
        if (data.success) {
          setLeaveRequests(data.leave_requests);
        } else {
          setError(data.message);
        }
      } catch (err) {
        setError('Failed to fetch leave requests');
        console.error('Error fetching leave requests:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaveRequests();
  }, [filterStatus]);

  // Handle approve action
  const handleApprove = async (requestId) => {
    setLoading(true);
    setError(null);
    setActionResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/leave/${requestId}/approve`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ approved_by: 'admin' }) // Replace 'admin' with actual admin ID or name
      });
      const data = await response.json();
      setActionResult({
        success: data.success,
        message: data.message
      });

      if (data.success) {
        setLeaveRequests((prev) =>
          prev.map((req) =>
            req.request_id === requestId ? { ...req, status: 'approved', approved_at: new Date().toISOString(), approved_by: 'admin' } : req
          )
        );
        if (selectedRequest && selectedRequest.request_id === requestId) {
          setSelectedRequest((prev) => ({
            ...prev,
            status: 'approved',
            approved_at: new Date().toISOString(),
            approved_by: 'admin'
          }));
        }
      }
    } catch (err) {
      setError('Failed to approve leave request');
      console.error('Error approving leave request:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle reject action
  const handleReject = async (requestId) => {
    setLoading(true);
    setError(null);
    setActionResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/leave/${requestId}/reject`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rejected_by: 'admin', reason: 'Request denied by admin' }) // Replace with actual admin ID and dynamic reason
      });
      const data = await response.json();
      setActionResult({
        success: data.success,
        message: data.message
      });

      if (data.success) {
        setLeaveRequests((prev) =>
          prev.map((req) =>
            req.request_id === requestId
              ? { ...req, status: 'rejected', rejection_reason: 'Request denied by admin', approved_by: 'admin' }
              : req
          )
        );
        if (selectedRequest && selectedRequest.request_id === requestId) {
          setSelectedRequest((prev) => ({
            ...prev,
            status: 'rejected',
            rejection_reason: 'Request denied by admin',
            approved_by: 'admin'
          }));
        }
      }
    } catch (err) {
      setError('Failed to reject leave request');
      console.error('Error rejecting leave request:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredRequests = leaveRequests.filter(
    (req) => filterStatus === 'all' || req.status === filterStatus
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getLeaveTypeColor = (type) => {
    switch (type) {
      case 'annual':
        return 'bg-blue-100 text-blue-800';
      case 'sick':
        return 'bg-purple-100 text-purple-800';
      case 'emergency':
        return 'bg-red-100 text-red-800';
      case 'personal':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Leave Administration</h2>
        <p className="text-gray-600">Manage employee leave requests</p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <div className="flex items-center space-x-2">
            <XCircle className="h-5 w-5 text-red-600" />
            <span className="font-medium text-red-800">Error</span>
          </div>
          <p className="mt-1 text-red-700">{error}</p>
        </div>
      )}

      {/* Action Result Display */}
      {actionResult && (
        <div
          className={`rounded-lg p-4 mb-4 ${
            actionResult.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}
        >
          <div className="flex items-center space-x-2">
            {actionResult.success ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <XCircle className="h-5 w-5 text-red-600" />
            )}
            <span className={`font-medium ${actionResult.success ? 'text-green-800' : 'text-red-800'}`}>
              {actionResult.success ? 'Success!' : 'Error'}
            </span>
          </div>
          <p className={`mt-1 ${actionResult.success ? 'text-green-700' : 'text-red-700'}`}>
            {actionResult.message}
          </p>
        </div>
      )}

      {!selectedRequest ? (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">
                Leave Requests ({filteredRequests.length})
              </h3>
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-gray-700">Filter:</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>

          {loading && <p className="text-center py-12 text-gray-600">Loading...</p>}
          {!loading && filteredRequests.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No leave requests found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Employee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Duration
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Submitted
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredRequests.map((request) => (
                    <tr key={request.request_id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {request.employee_name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {request.employee_id}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLeaveTypeColor(request.leave_type)}`}>
                          {request.leave_type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(request.start_date).toLocaleDateString()} -{' '}
                        {new Date(request.end_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(request.submitted_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button
                          onClick={() => setSelectedRequest(request)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          View Details
                        </button>
                        {request.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleApprove(request.request_id)}
                              className="text-green-600 hover:text-green-900"
                              disabled={loading}
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleReject(request.request_id)}
                              className="text-red-600 hover:text-red-900"
                              disabled={loading}
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSelectedRequest(null)}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Back to Leave Requests
            </button>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Leave Request Details</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedRequest.status)}`}>
                {selectedRequest.status.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Employee</label>
                  <p className="text-sm text-gray-900">{selectedRequest.employee_name}</p>
                  <p className="text-sm text-gray-500">{selectedRequest.employee_id}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Leave Type</label>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getLeaveTypeColor(selectedRequest.leave_type)}`}>
                    {selectedRequest.leave_type}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Start Date</label>
                  <p className="text-sm text-gray-900">{new Date(selectedRequest.start_date).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">End Date</label>
                  <p className="text-sm text-gray-900">{new Date(selectedRequest.end_date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Submitted At</label>
                  <p className="text-sm text-gray-900">{new Date(selectedRequest.submitted_at).toLocaleString()}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Duration</label>
                  <p className="text-sm text-gray-900">{selectedRequest.duration_days} days</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Reason</label>
                  <p className="text-sm text-gray-900">{selectedRequest.reason || 'N/A'}</p>
                </div>
                {selectedRequest.rejection_reason && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Rejection Reason</label>
                    <p className="text-sm text-gray-900">{selectedRequest.rejection_reason}</p>
                  </div>
                )}
                {selectedRequest.approved_by && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Approved By</label>
                    <p className="text-sm text-gray-900">{selectedRequest.approved_by}</p>
                  </div>
                )}
              </div>
            </div>

            {selectedRequest.status === 'pending' && (
              <div className="mt-8 flex justify-end space-x-4">
                <button
                  onClick={() => handleReject(selectedRequest.request_id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium flex items-center space-x-2"
                  disabled={loading}
                >
                  <XCircle className="h-4 w-4" />
                  <span>Reject</span>
                </button>
                <button
                  onClick={() => handleApprove(selectedRequest.request_id)}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium flex items-center space-x-2"
                  disabled={loading}
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Approve</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
