'use client'
import React, { useState, useEffect,useRef, useCallback } from 'react';
import { Camera, Upload, Users, Calendar, CheckCircle, XCircle, Clock, UserPlus, FileText, Home, Settings, LogOut, User, Building, Briefcase } from 'lucide-react';
import Webcam from 'react-webcam';
// Employee Attendance Component
const videoConstraints = {
  facingMode: 'user',
  width: { ideal: 480 }, // Use ideal to avoid OverconstrainedError
  height: { ideal: 360 }
};
const API_BASE_URL = 'http://localhost:5000/api';
export default function EmployeeAttendance(){
  const webcamRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [cameraError, setCameraError] = useState(null);
  const [isCameraReady, setIsCameraReady] = useState(false);

  // Check camera permissions on mount
  useEffect(() => {
    const checkPermissions = async () => {
      try {
        const permissionStatus = await navigator.permissions.query({ name: 'camera' });
        if (permissionStatus.state === 'denied') {
          setCameraError('Camera permission denied. Please allow camera access in your browser settings.');
        } else if (permissionStatus.state === 'prompt') {
          // Permission not yet granted; will be requested when Webcam initializes
          setCameraError(null);
        } else {
          setCameraError(null);
        }
      } catch (err) {
        console.error('Error checking permissions:', err);
        setCameraError('Unable to check camera permissions.');
      }
    };
    checkPermissions();
  }, []);

  // Capture a screenshot from webcam
  const capture = useCallback(() => {
    if (webcamRef.current && isCameraReady) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        setCapturedImage(imageSrc);
        setResult(null);
      } else {
        setCameraError('Failed to capture image. Please ensure the camera is working.');
      }
    } else {
      setCameraError('Camera is not ready. Please wait or check camera settings.');
    }
  }, [webcamRef, isCameraReady]);

  // Send image to API
  const handleAttendance = async (action) => {
    if (!capturedImage) {
      setResult({ success: false, message: 'Please capture a photo first', action });
      return;
    }

    setLoading(true);
    try {
      const blob = await (await fetch(capturedImage)).blob();
      const formData = new FormData();
      formData.append('image', blob, 'capture.jpg');
      formData.append('action', action);

      const response = await fetch(`${API_BASE_URL}/attendance`, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResult({ ...data, action });
    } catch (error) {
      console.error('Attendance API error:', error);
      setResult({
        success: false,
        message: 'Failed to connect to server',
        action
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle webcam errors
  const handleUserMediaError = (error) => {
    console.error('Webcam error:', error);
    let errorMessage = 'Failed to access camera: ';
    if (error.name === 'NotAllowedError') {
      errorMessage += 'Permission denied. Please allow camera access.';
    } else if (error.name === 'OverconstrainedError') {
      errorMessage += 'Camera constraints not supported. Try a different device or resolution.';
    } else if (error.name === 'NotFoundError') {
      errorMessage += 'No camera found. Please connect a camera.';
    } else {
      errorMessage += error.message;
    }
    setCameraError(errorMessage);
    setIsCameraReady(false);
  };

  // Handle webcam ready
  const handleUserMedia = () => {
    setIsCameraReady(true);
    setCameraError(null);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Employee Attendance</h2>
        <p className="text-gray-600">Use your camera to check in or check out</p>
      </div>

      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        {cameraError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2">
              <XCircle className="h-5 w-5 text-red-600" />
              <span className="font-medium text-red-800">Camera Error</span>
            </div>
            <p className="mt-1 text-red-700">{cameraError}</p>
          </div>
        )}

        {!capturedImage ? (
          <div className="flex flex-col items-center">
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={videoConstraints}
              className="rounded-lg shadow"
              onUserMediaError={handleUserMediaError}
              onUserMedia={handleUserMedia}
            />
            <button
              onClick={capture}
              disabled={!isCameraReady}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium flex items-center space-x-2 disabled:opacity-50"
            >
              <Camera className="h-5 w-5" />
              <span>Capture</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <img src={capturedImage} alt="Captured" className="rounded-lg shadow max-h-64" />
            <div className="mt-4 flex space-x-4">
              <button
                onClick={() => handleAttendance('check_in')}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium disabled:opacity-50 flex items-center space-x-2"
              >
                <CheckCircle className="h-4 w-4" />
                <span>{loading ? 'Processing...' : 'Check In'}</span>
              </button>
              <button
                onClick={() => handleAttendance('check_out')}
                disabled={loading}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-medium disabled:opacity-50 flex items-center space-x-2"
              >
                <XCircle className="h-4 w-4" />
                <span>{loading ? 'Processing...' : 'Check Out'}</span>
              </button>
              <button
                onClick={() => setCapturedImage(null)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-3 rounded-md font-medium"
              >
                Retake
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Result Display */}
      {result && (
        <div className={`rounded-lg p-4 ${
          result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          <div className="flex items-center space-x-2">
            {result.success ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <XCircle className="h-5 w-5 text-red-600" />
            )}
            <span className={`font-medium ${result.success ? 'text-green-800' : 'text-red-800'}`}>
              {result.success ? 'Success!' : 'Error'}
            </span>
          </div>
          <p className={`mt-1 ${result.success ? 'text-green-700' : 'text-red-700'}`}>
            {result.message}
          </p>
        </div>
      )}
    </div>
  );
};
