import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle, XCircle, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const LoadingAnimation = () => {
    return (
        <div className="flex flex-col items-center justify-center py-12">
            {/* 3D Cube Animation */}
            <div className="relative w-32 h-32 mb-6">
                <div className="absolute inset-0 animate-spin-slow">
                    <div className="w-full h-full bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-3xl opacity-20 blur-2xl"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-2xl animate-pulse shadow-2xl"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center animate-ping">
                    <div className="w-16 h-16 border-4 border-purple-500 rounded-2xl opacity-30"></div>
                </div>
            </div>

            <p className="text-white font-semibold text-lg mb-2">Processing Dataset...</p>
            <p className="text-gray-400 text-sm">Training ML models with your data</p>

            {/* Progress Dots */}
            <div className="flex gap-2 mt-4">
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                    ></div>
                ))}
            </div>
        </div >
    );
};

const DataUpload = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
            setError('Please upload a CSV file');
            return;
        }
        setFile(file);
        setError(null);
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setError(null);

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('http://localhost:8000/api/upload_dataset', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error('Upload failed');

            const result = await response.json();

            // Simulate processing time for animation
            await new Promise(resolve => setTimeout(resolve, 2000));

            setSuccess(true);

            // Redirect back to dashboard after 2 seconds
            setTimeout(() => {
                navigate('/');
            }, 2000);

        } catch (err) {
            setError(err.message || 'Upload failed. Please try again.');
            setUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={() => navigate('/')}
                        className="text-gray-400 hover:text-white transition-colors mb-4"
                    >
                        ← Back to Dashboard
                    </button>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                        Upload New Dataset
                    </h1>
                    <p className="text-gray-400">Upload a CSV file to update the system with new data</p>
                </div>

                {/* Upload Area */}
                <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8">
                    {uploading ? (
                        <LoadingAnimation />
                    ) : success ? (
                        <div className="flex flex-col items-center justify-center py-12">
                            <CheckCircle className="w-20 h-20 text-green-500 mb-4" />
                            <p className="text-white font-semibold text-xl mb-2">Upload Successful!</p>
                            <p className="text-gray-400">Redirecting to dashboard...</p>
                        </div>
                    ) : (
                        <>
                            {/* Drag & Drop Zone */}
                            <div
                                className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${dragActive
                                    ? 'border-purple-500 bg-purple-500/10'
                                    : 'border-gray-600 hover:border-gray-500'
                                    }`}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                            >
                                <input
                                    type="file"
                                    id="file-upload"
                                    className="hidden"
                                    accept=".csv"
                                    onChange={handleChange}
                                />

                                <label htmlFor="file-upload" className="cursor-pointer">
                                    <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                                    <p className="text-white font-semibold mb-2">
                                        {file ? file.name : 'Drop your CSV file here'}
                                    </p>
                                    <p className="text-gray-400 text-sm mb-4">
                                        or click to browse
                                    </p>
                                    <div className="inline-block px-6 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                                        Choose File
                                    </div>
                                </label>
                            </div>

                            {/* File Info */}
                            {file && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-6 bg-gray-700/30 rounded-2xl p-4 flex items-center justify-between"
                                >
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-8 h-8 text-purple-400" />
                                        <div>
                                            <p className="text-white font-semibold">{file.name}</p>
                                            <p className="text-gray-400 text-sm">
                                                {(file.size / 1024).toFixed(2)} KB
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setFile(null)}
                                        className="text-gray-400 hover:text-red-400 transition-colors"
                                    >
                                        <XCircle className="w-6 h-6" />
                                    </button>
                                </motion.div>
                            )}

                            {/* Error Message */}
                            {error && (
                                <div className="mt-4 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400">
                                    {error}
                                </div>
                            )}

                            {/* Upload Button */}
                            <button
                                onClick={handleUpload}
                                disabled={!file || uploading}
                                className={`w-full mt-6 py-4 rounded-2xl font-semibold text-white transition-all ${file && !uploading
                                    ? 'bg-gradient-to-r from-purple-600 to-cyan-600 hover:shadow-lg hover:shadow-purple-500/50'
                                    : 'bg-gray-700 cursor-not-allowed opacity-50'
                                    }`}
                            >
                                {uploading ? 'Uploading...' : 'Upload & Process'}
                            </button>

                            {/* Info */}
                            <div className="mt-6 text-sm text-gray-400">
                                <p className="font-semibold mb-2">Required CSV Format:</p>
                                <code className="block bg-gray-900/50 rounded-xl p-3 text-xs">
                                    timestamp, hour, day_of_week, occupancy, energy_kwh, water_lpm, waste_pct
                                </code>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DataUpload;
