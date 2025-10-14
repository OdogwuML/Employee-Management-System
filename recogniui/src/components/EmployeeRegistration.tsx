// 'use client'
// import React, { useState, useEffect,useRef, useCallback } from 'react';
// import { Camera, Upload, Users, Calendar, CheckCircle, XCircle, Clock, UserPlus, FileText, Home, Settings, LogOut, User, Building, Briefcase } from 'lucide-react';
// import Webcam from 'react-webcam';
// // Employee Registration Component
// export default function EmployeeRegistration(){
//   const [formData, setFormData] = useState({
//     employee_id: '',
//     name: '',
//     department: '',
//     position: ''
//   });
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [preview, setPreview] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleImageSelect = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setSelectedImage(file);
//       const reader = new FileReader();
//       reader.onload = (e) => setPreview(e.target.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!selectedImage) {
//       alert('Please select an image');
//       return;
//     }

//     setLoading(true);
//     const formDataToSend = new FormData();
//     Object.keys(formData).forEach(key => {
//       formDataToSend.append(key, formData[key]);
//     });
//     formDataToSend.append('image', selectedImage);

//     try {
//       const response = await fetch(`${API_BASE_URL}/register`, {
//         method: 'POST',
//         body: formDataToSend,
//       });
//       const data = await response.json();
//       setResult(data);
//       if (data.success) {
//         setFormData({
//           employee_id: '',
//           name: '',
//           department: '',
//           position: ''
//         });
//         setSelectedImage(null);
//         setPreview('');
//       }
//     } catch (error) {
//       setResult({
//         success: false,
//         message: 'Failed to connect to server'
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-8">
//       <div className="text-center">
//         <h2 className="text-2xl font-bold text-gray-900 mb-2">Register New Employee</h2>
//         <p className="text-gray-600">Add employee details and photo for face recognition</p>
//       </div>

//       <div className="bg-white rounded-lg shadow p-6 max-w-2xl mx-auto">
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-black mb-1">
//                 Employee ID *
//               </label>
//               <input
//                 type="text"
//                 name="employee_id"
//                 value={formData.employee_id}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Full Name *
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Department
//               </label>
//               <input
//                 type="text"
//                 name="department"
//                 value={formData.department}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Position
//               </label>
//               <input
//                 type="text"
//                 name="position"
//                 value={formData.position}
//                 onChange={handleInputChange}
//                 className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//           </div>

//           {/* Image Upload */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Employee Photo *
//             </label>
//             <div className="flex items-center justify-center w-full">
//               <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
//                 <div className="flex flex-col items-center justify-center pt-5 pb-6">
//                   {preview ? (
//                     <img src={preview} alt="Preview" className="max-h-48 max-w-full object-contain rounded" />
//                   ) : (
//                     <>
//                       <Upload className="w-10 h-10 mb-3 text-gray-400" />
//                       <p className="mb-2 text-sm text-gray-500">
//                         <span className="font-semibold">Click to upload</span> employee photo
//                       </p>
//                       <p className="text-xs text-gray-500">PNG, JPG, JPEG (MAX. 10MB)</p>
//                     </>
//                   )}
//                 </div>
//                 <input
//                   type="file"
//                   className="hidden"
//                   accept="image/*"
//                   onChange={handleImageSelect}
//                   required
//                 />
//               </label>
//             </div>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
//           >
//             <UserPlus className="h-4 w-4" />
//             <span>{loading ? 'Registering...' : 'Register Employee'}</span>
//           </button>
//         </form>

//         {result && (
//           <div className={`mt-4 rounded-lg p-4 ${
//             result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
//           }`}>
//             <div className="flex items-center space-x-2">
//               {result.success ? (
//                 <CheckCircle className="h-5 w-5 text-green-600" />
//               ) : (
//                 <XCircle className="h-5 w-5 text-red-600" />
//               )}
//               <span className={`font-medium ${result.success ? 'text-green-800' : 'text-red-800'}`}>
//                 {result.success ? 'Success!' : 'Error'}
//               </span>
//             </div>
//             <p className={`mt-1 ${result.success ? 'text-green-700' : 'text-red-700'}`}>
//               {result.message}
//             </p>
//             {result.success && result.employee_id && (
//               <p className="mt-1 text-sm text-green-600">
//                 Employee ID: {result.employee_id}
//               </p>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

'use client'
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Camera, CheckCircle, XCircle, UserPlus } from 'lucide-react';
import Webcam from 'react-webcam';

const API_BASE_URL = 'http://localhost:5000/api';

const videoConstraints = {
  facingMode: 'user',
  width: { ideal: 480 },
  height: { ideal: 360 }
};

// Employee Registration Component
export default function EmployeeRegistration(){
  const webcamRef = useRef(null);
  const [formData, setFormData] = useState({
    employee_id: '',
    name: '',
    department: '',
    position: ''
  });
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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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

  const handleSubmit = async () => {
    if (!formData.employee_id || !formData.name) {
      setResult({
        success: false,
        message: 'Please fill in all required fields'
      });
      return;
    }

    if (!capturedImage) {
      setResult({
        success: false,
        message: 'Please capture a photo first'
      });
      return;
    }

    setLoading(true);

    try {
      // Convert base64 image to blob
      const blob = await (await fetch(capturedImage)).blob();

      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });
      formDataToSend.append('image', blob, 'capture.jpg');

      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        body: formDataToSend,
      });
      const data = await response.json();
      setResult(data);
      
      if (data.success) {
        setFormData({
          employee_id: '',
          name: '',
          department: '',
          position: ''
        });
        setCapturedImage(null);
      }
    } catch (error) {
      console.error('Registration error:', error);
      setResult({
        success: false,
        message: 'Failed to connect to server'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Register New Employee</h2>
        <p className="text-gray-600">Add employee details and capture photo for face recognition</p>
      </div>

      <div className="bg-white rounded-lg shadow p-6 max-w-2xl mx-auto">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Employee ID *
              </label>
              <input
                type="text"
                name="employee_id"
                value={formData.employee_id}
                onChange={handleInputChange}
                className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Position
              </label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleInputChange}
                className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Employee Photo *
            </label>

            {cameraError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <div className="flex items-center space-x-2">
                  <XCircle className="h-5 w-5 text-red-600" />
                  <span className="font-medium text-red-800">Camera Error</span>
                </div>
                <p className="mt-1 text-red-700">{cameraError}</p>
              </div>
            )}

            <div className="flex items-center justify-center w-full">
              <div className="w-full border-2 border-gray-300 border-dashed rounded-lg p-4 bg-gray-50">
                {!capturedImage ? (
                  <div className="flex flex-col items-center">
                    <Webcam
                      audio={false}
                      ref={webcamRef}
                      screenshotFormat="image/jpeg"
                      videoConstraints={videoConstraints}
                      className="rounded-lg shadow mb-4"
                      onUserMediaError={handleUserMediaError}
                      onUserMedia={handleUserMedia}
                    />
                    <button
                      type="button"
                      onClick={capture}
                      disabled={!isCameraReady}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium flex items-center space-x-2 disabled:opacity-50"
                    >
                      <Camera className="h-5 w-5" />
                      <span>Capture Photo</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <img src={capturedImage} alt="Captured" className="rounded-lg shadow max-h-64 mb-4" />
                    <button
                      type="button"
                      onClick={() => setCapturedImage(null)}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-md font-medium"
                    >
                      Retake Photo
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading || !capturedImage}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            <UserPlus className="h-4 w-4" />
            <span>{loading ? 'Registering...' : 'Register Employee'}</span>
          </button>
        </div>

        {result && (
          <div className={`mt-4 rounded-lg p-4 ${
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
            {result.success && result.employee_id && (
              <p className="mt-1 text-sm text-green-600">
                Employee ID: {result.employee_id}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}