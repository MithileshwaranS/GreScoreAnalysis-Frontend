import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState("personal");
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({});
    const [newApplication, setNewApplication] = useState({
        university_name: "",
        appl_status: "Pending"
    });
    const [editingApplication, setEditingApplication] = useState(null);
    const [showAddApplication, setShowAddApplication] = useState(false);
    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");

    const fetchUserData = async () => {
        if (!userId) {
            console.error("No user ID found, redirecting to login.");
            navigate("/");
            return;
        }
    
        try {
            const response = await fetch(`http://localhost:3000/user/${userId}`);
            const data = await response.json();
            console.log("Fetched User Data:", data);
            
            setUser(data);
            
            // Set form data with defaults for new users
            setFormData({
                name: data.name || "",
                email: data.email || "",
                city: data.city || "",
                gender: data.gender || "",
                date_of_birth: data.date_of_birth || "",
                verbal_score: data.gre_score?.verbal_score || "",
                quantitative_score: data.gre_score?.quantitative_score || "",
                analytical_score: data.gre_score?.analytical_score || "",
                test_type: data.language_proficiency?.test_type || "IELTS",
                listening_score: data.language_proficiency?.listening_score || "",
                speaking_score: data.language_proficiency?.speaking_score || "",
                writing_score: data.language_proficiency?.writing_score || ""
            });
        } catch (error) {
            console.error("Error fetching user:", error);
        }
    };

    useEffect(() => {
        fetchUserData();
    }, [userId, navigate]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleApplicationInputChange = (e) => {
        const { name, value } = e.target;
        setNewApplication(prev => ({
            ...prev,
            [name]: value
        }));
    };

    
  
   const handleEditApplicationInputChange = (e) => {
    const { name, value } = e.target;
    setEditingApplication(prev => ({
        ...prev,
        [name]: value
    }));
};
// Add this function to create student record when needed
const createStudentRecord = async () => {
    try {
        const response = await fetch(`http://localhost:3000/student`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                userid: userId,
                city: formData.city || "",
                gender: formData.gender || "",
                date_of_birth: formData.date_of_birth || null
            }),
        });

        if (!response.ok) throw new Error("Failed to create student record");
        
        const result = await response.json();
        console.log("Student record created:", result);
        return result.student_id;
    } catch (error) {
        console.error("Error creating student record:", error);
        throw error;
    }
};

const handleSave = async () => {
    try {
        // Update personal info
        if (activeTab === "personal") {
            let studentId = user.student_id;
            
            // If no student record exists, create one
            if (!studentId) {
                studentId = await createStudentRecord();
            }

            // Update both login and student tables
            await Promise.all([
                fetch(`http://localhost:3000/user/${userId}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        city: formData.city,
                        gender: formData.gender,
                        date_of_birth: formData.date_of_birth
                    }),
                }),
                fetch(`http://localhost:3000/student/${studentId}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        city: formData.city,
                        gender: formData.gender,
                        date_of_birth: formData.date_of_birth
                    }),
                })
            ]);
        }
        
        setEditMode(false);
        fetchUserData();
    } catch (error) {
        console.error("Error updating data:", error);
        alert(`Error: ${error.message}`);
    }
};

    const handleSaveGRE = async () => {
        try {
            const response = await fetch(`http://localhost:3000/gre/${user.student_id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    verbal_score: formData.verbal_score,
                    quantitative_score: formData.quantitative_score,
                    analytical_score: formData.analytical_score
                }),
            });

            if (!response.ok) throw new Error("Failed to update GRE scores");
            
            const result = await response.json();
            console.log("GRE updated:", result);
            setEditMode(false);
            fetchUserData();
        } catch (error) {
            console.error("Error updating GRE:", error);
            alert(`Error: ${error.message}`);
        }
    };

    const handleSaveLanguage = async () => {
        try {
            const response = await fetch(`http://localhost:3000/language/${user.student_id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    test_type: formData.test_type,
                    listening_score: formData.listening_score,
                    speaking_score: formData.speaking_score,
                    writing_score: formData.writing_score
                }),
            });

            if (!response.ok) throw new Error("Failed to update language scores");
            
            const result = await response.json();
            console.log("Language updated:", result);
            setEditMode(false);
            fetchUserData();
        } catch (error) {
            console.error("Error updating language:", error);
            alert(`Error: ${error.message}`);
        }
    };

    const handleAddApplication = async () => {
        try {
            const response = await fetch(`http://localhost:3000/applications/${userId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    university_name: newApplication.university_name,
                    appl_status: newApplication.appl_status
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to add application");
            }

            const result = await response.json();
            console.log("Application added:", result);

            setShowAddApplication(false);
            setNewApplication({
                university_name: "",
                appl_status: "Pending"
            });
            fetchUserData();
        } catch (error) {
            console.error("Error adding application:", error);
            alert(`Error: ${error.message}`);
        }
    };

    const handleEditApplication = async () => {
        try {
            if (!editingApplication || !editingApplication.appl_id) {
                throw new Error("No application selected for editing");
            }
    
            const response = await fetch(`http://localhost:3000/applications/${editingApplication.appl_id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    university_name: editingApplication.university_name,
                    appl_status: editingApplication.appl_status
                }),
            });
    
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to update application");
            }
    
            const result = await response.json();
            console.log("Application updated:", result);
            
            // Update the local state immediately instead of refetching
            setUser(prev => ({
                ...prev,
                applications: prev.applications.map(app => 
                    app.appl_id === editingApplication.appl_id ? 
                    {...app, ...editingApplication} : app
                )
            }));
            
            setEditingApplication(null);
        } catch (error) {
            console.error("Error updating application:", error);
            alert(`Error: ${error.message}`);
        }
    };

    const handleDeleteApplication = async (applId) => {
        if (!window.confirm("Are you sure you want to delete this application?")) return;
        
        try {
            const response = await fetch(`http://localhost:3000/applications/${applId}`, {
                method: "DELETE",
            });
    
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to delete application");
            }
    
            // Update the local state immediately instead of refetching
            setUser(prev => ({
                ...prev,
                applications: prev.applications.filter(app => app.appl_id !== applId)
            }));
        } catch (error) {
            console.error("Error deleting application:", error);
            alert(`Error: ${error.message}`);
        }
    };

    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 text-lg font-medium text-gray-700">Loading your profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Profile Header */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 sm:p-8 text-white">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                            <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-4xl font-bold">
                                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                            </div>
                            <div className="flex-1">
                                <h1 className="text-2xl sm:text-3xl font-bold">{user.name || "User"}</h1>
                                <p className="text-blue-100">{user.email || "user@example.com"}</p>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">{user.city || "Unknown City"}</span>
                                    {user.gender && <span className="bg-white/20 px-3 py-1 rounded-full text-sm">{user.gender}</span>}
                                </div>
                            </div>
                            <div>
                                {!editMode ? (
                                    <button
                                        onClick={() => setEditMode(true)}
                                        className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
                                    >
                                        Edit Profile
                                    </button>
                                ) : (
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                if (activeTab === "gre") handleSaveGRE();
                                                else if (activeTab === "language") handleSaveLanguage();
                                                else handleSave();
                                            }}
                                            className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
                                        >
                                            Save Changes
                                        </button>
                                        <button
                                            onClick={() => {
                                                setEditMode(false);
                                                setEditingApplication(null);
                                                fetchUserData();
                                            }}
                                            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Navigation */}
<div className="lg:w-1/4">
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <nav className="p-4">
            <button
                onClick={() => setActiveTab("personal")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium ${activeTab === "personal" ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
                <i className="fas fa-user-circle mr-3"></i> Personal Details
            </button>
            <button
                onClick={() => setActiveTab("applications")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium ${activeTab === "applications" ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
                <i className="fas fa-file-alt mr-3"></i> Applications {user.applications?.length > 0 && `(${user.applications.length})`}
            </button>
            <button
                onClick={() => setActiveTab("gre")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium ${activeTab === "gre" ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
                <i className="fas fa-chart-line mr-3"></i> GRE Scores
            </button>
            <button
                onClick={() => setActiveTab("language")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium ${activeTab === "language" ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
                <i className="fas fa-language mr-3"></i> Language Proficiency
            </button>
        </nav>
    </div>
</div>

                    {/* Content Area */}
                    <div className="lg:w-3/4">
                        {/* Personal Details */}
                        {activeTab === "personal" && (
                            <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8">
                                <div className="border-b border-gray-100 p-6">
                                    <h2 className="text-xl font-bold text-gray-800 flex items-center">
                                        <i className="fas fa-user-circle text-blue-500 mr-3"></i>
                                        Personal Information
                                    </h2>
                                </div>
                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-500">Full Name</h3>
                                            {editMode ? (
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name || ""}
                                                    onChange={handleInputChange}
                                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            ) : (
                                                <p className="mt-1 text-lg font-medium">{user.name || "Not provided"}</p>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-500">Email Address</h3>
                                            {editMode ? (
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email || ""}
                                                    onChange={handleInputChange}
                                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            ) : (
                                                <p className="mt-1 text-lg font-medium">{user.email || "Not provided"}</p>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-500">Date of Birth</h3>
                                            {editMode ? (
                                                <input
                                                    type="date"
                                                    name="date_of_birth"
                                                    value={formData.date_of_birth || ""}
                                                    onChange={handleInputChange}
                                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            ) : (
                                                <p className="mt-1 text-lg font-medium">{user.date_of_birth || "Not provided"}</p>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-500">City</h3>
                                            {editMode ? (
                                                <input
                                                    type="text"
                                                    name="city"
                                                    value={formData.city || ""}
                                                    onChange={handleInputChange}
                                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            ) : (
                                                <p className="mt-1 text-lg font-medium">{user.city || "Not provided"}</p>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-500">Gender</h3>
                                            {editMode ? (
                                                <select
                                                    name="gender"
                                                    value={formData.gender || ""}
                                                    onChange={handleInputChange}
                                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                    <option value="Other">Other</option>
                                                    <option value="Prefer not to say">Prefer not to say</option>
                                                </select>
                                            ) : (
                                                <p className="mt-1 text-lg font-medium">{user.gender || "Not provided"}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Applications */}
                        {activeTab === "applications" && (
                            <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8">
                                <div className="border-b border-gray-100 p-6 flex justify-between items-center">
                                    <h2 className="text-xl font-bold text-gray-800 flex items-center">
                                        <i className="fas fa-file-alt text-blue-500 mr-3"></i>
                                        Your Applications
                                    </h2>
                                    <button
                                        onClick={() => setShowAddApplication(true)}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                                    >
                                        <i className="fas fa-plus mr-2"></i> Add Application
                                    </button>
                                </div>
                                <div className="p-6">
                                    {/* Add Application Form */}
                                    {showAddApplication && (
                                        <div className="bg-blue-50 rounded-lg p-4 mb-6">
                                            <h3 className="text-lg font-medium text-blue-800 mb-4">Add New Application</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">University Name</label>
                                                    <input
                                                        type="text"
                                                        name="university_name"
                                                        value={newApplication.university_name}
                                                        onChange={handleApplicationInputChange}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                                    <select
                                                        name="appl_status"
                                                        value={newApplication.appl_status}
                                                        onChange={handleApplicationInputChange}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    >
                                                        <option value="Pending">Pending</option>
                                                        <option value="Accepted">Accepted</option>
                                                        <option value="Rejected">Rejected</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="flex justify-end gap-2 mt-4">
                                                <button
                                                    onClick={() => setShowAddApplication(false)}
                                                    className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    onClick={handleAddApplication}
                                                    className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
                                                >
                                                    Save Application
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {/* Applications List */}
{user.applications.length > 0 ? (
    <div className="space-y-4">
        {user.applications.map((application) => (
            <div key={application.appl_id} className="border border-gray-100 rounded-lg p-5 hover:shadow-sm transition-shadow">
                {editingApplication?.appl_id === application.appl_id ? (
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">University Name</label>
                                <input
                                    type="text"
                                    name="university_name"
                                    value={editingApplication.university_name || ""}
                                    onChange={handleEditApplicationInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select
                                    name="appl_status"
                                    value={editingApplication.appl_status || "Pending"}
                                    onChange={handleEditApplicationInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Accepted">Accepted</option>
                                    <option value="Rejected">Rejected</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setEditingApplication(null)}
                                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleEditApplication}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-lg text-gray-800">
                                {application.university_name || "University Name Not Provided"}
                            </h3>
                            <div className="flex items-center mt-2">
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                    application.appl_status === "Accepted" ? "bg-green-100 text-green-800" :
                                    application.appl_status === "Rejected" ? "bg-red-100 text-red-800" :
                                    "bg-yellow-100 text-yellow-800"
                                }`}>
                                    {application.appl_status || "Pending"}
                                </span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <div className="text-right mr-4">
                                <p className="text-sm text-gray-500">Application ID</p>
                                <p className="font-mono text-gray-700">{application.appl_id}</p>
                            </div>
                            <button
                                onClick={() => setEditingApplication({...application})}
                                className="text-blue-600 hover:text-blue-800 p-2"
                                title="Edit"
                            >
                                <i className="fas fa-edit"></i>
                            </button>
                            <button
                                onClick={() => handleDeleteApplication(application.appl_id)}
                                className="text-red-600 hover:text-red-800 p-2"
                                title="Delete"
                            >
                                <i className="fas fa-trash-alt"></i>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        ))}
    </div>
) : (
    <div className="text-center py-8">
        <i className="fas fa-file-alt text-4xl text-gray-300 mb-4"></i>
        <h3 className="text-lg font-medium text-gray-500">No applications yet</h3>
        <button
            onClick={() => setShowAddApplication(true)}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
            Add Your First Application
        </button>
    </div>
)}
                                </div>
                            </div>
                        )}

                        {/* GRE Scores */}
                        {activeTab === "gre" && (
                            <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8">
                                <div className="border-b border-gray-100 p-6">
                                    <h2 className="text-xl font-bold text-gray-800 flex items-center">
                                        <i className="fas fa-chart-line text-blue-500 mr-3"></i>
                                        GRE Test Scores
                                    </h2>
                                </div>
                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className={`${editMode ? "bg-blue-100" : "bg-blue-50"} rounded-xl p-5 text-center`}>
                                            <h3 className="text-sm font-medium text-blue-600">Verbal Score</h3>
                                            {editMode ? (
                                                <input
                                                    type="number"
                                                    min="130"
                                                    max="170"
                                                    name="verbal_score"
                                                    value={formData.verbal_score || ""}
                                                    onChange={handleInputChange}
                                                    className="mt-2 w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-2xl font-bold text-blue-800"
                                                />
                                            ) : (
                                                <p className="mt-2 text-3xl font-bold text-blue-800">{user.gre_score?.verbal_score || "N/A"}</p>
                                            )}
                                            <p className="mt-1 text-xs text-blue-500">/ 170</p>
                                        </div>
                                        <div className={`${editMode ? "bg-indigo-100" : "bg-indigo-50"} rounded-xl p-5 text-center`}>
                                            <h3 className="text-sm font-medium text-indigo-600">Quantitative Score</h3>
                                            {editMode ? (
                                                <input
                                                    type="number"
                                                    min="130"
                                                    max="170"
                                                    name="quantitative_score"
                                                    value={formData.quantitative_score || ""}
                                                    onChange={handleInputChange}
                                                    className="mt-2 w-full px-3 py-2 border border-indigo-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center text-2xl font-bold text-indigo-800"
                                                />
                                            ) : (
                                                <p className="mt-2 text-3xl font-bold text-indigo-800">{user.gre_score?.quantitative_score || "N/A"}</p>
                                            )}
                                            <p className="mt-1 text-xs text-indigo-500">/ 170</p>
                                        </div>
                                        <div className={`${editMode ? "bg-purple-100" : "bg-purple-50"} rounded-xl p-5 text-center`}>
                                            <h3 className="text-sm font-medium text-purple-600">Analytical Score</h3>
                                            {editMode ? (
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="6"
                                                    step="0.5"
                                                    name="analytical_score"
                                                    value={formData.analytical_score || ""}
                                                    onChange={handleInputChange}
                                                    className="mt-2 w-full px-3 py-2 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-center text-2xl font-bold text-purple-800"
                                                />
                                            ) : (
                                                <p className="mt-2 text-3xl font-bold text-purple-800">{user.gre_score?.analytical_score || "N/A"}</p>
                                            )}
                                            <p className="mt-1 text-xs text-purple-500">/ 6</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Language Proficiency */}
                        {activeTab === "language" && (
                            <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8">
                                <div className="border-b border-gray-100 p-6">
                                    <h2 className="text-xl font-bold text-gray-800 flex items-center">
                                        <i className="fas fa-language text-blue-500 mr-3"></i>
                                        Language Proficiency
                                    </h2>
                                    <p className="text-sm text-gray-500 mt-1">{user.language_proficiency?.test_type || "IELTS"} Test</p>
                                </div>
                                <div className="p-6">
                                    {editMode && (
                                        <div className="mb-6">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Test Type</label>
                                            <select
                                                name="test_type"
                                                value={formData.test_type || "IELTS"}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="IELTS">IELTS</option>
                                                <option value="TOEFL">TOEFL</option>
                                                <option value="PTE">PTE</option>
                                                <option value="Duolingo">Duolingo</option>
                                            </select>
                                        </div>
                                    )}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="bg-white border border-gray-100 rounded-xl p-5">
                                            <div className="flex justify-between items-center">
                                                <h3 className="text-sm font-medium text-gray-600">Listening</h3>
                                                {editMode ? (
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        max={formData.test_type === "IELTS" ? "9" : "30"}
                                                        step="0.5"
                                                        name="listening_score"
                                                        value={formData.listening_score || ""}
                                                        onChange={handleInputChange}
                                                        className="w-16 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
                                                    />
                                                ) : (
                                                    <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-800 rounded-full">
                                                        {user.language_proficiency?.listening_score || "N/A"}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-green-500" 
                                                    style={{ width: `${((user.language_proficiency?.listening_score || 0) / (formData.test_type === "IELTS" ? 9 : 30)) * 100}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                        <div className="bg-white border border-gray-100 rounded-xl p-5">
                                            <div className="flex justify-between items-center">
                                                <h3 className="text-sm font-medium text-gray-600">Speaking</h3>
                                                {editMode ? (
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        max={formData.test_type === "IELTS" ? "9" : "30"}
                                                        step="0.5"
                                                        name="speaking_score"
                                                        value={formData.speaking_score || ""}
                                                        onChange={handleInputChange}
                                                        className="w-16 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
                                                    />
                                                ) : (
                                                    <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                                                        {user.language_proficiency?.speaking_score || "N/A"}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-blue-500" 
                                                    style={{ width: `${((user.language_proficiency?.speaking_score || 0) / (formData.test_type === "IELTS" ? 9 : 30)) * 100}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                        <div className="bg-white border border-gray-100 rounded-xl p-5">
                                            <div className="flex justify-between items-center">
                                                <h3 className="text-sm font-medium text-gray-600">Writing</h3>
                                                {editMode ? (
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        max={formData.test_type === "IELTS" ? "9" : "30"}
                                                        step="0.5"
                                                        name="writing_score"
                                                        value={formData.writing_score || ""}
                                                        onChange={handleInputChange}
                                                        className="w-16 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
                                                    />
                                                ) : (
                                                    <span className="text-xs font-medium px-2 py-1 bg-purple-100 text-purple-800 rounded-full">
                                                        {user.language_proficiency?.writing_score || "N/A"}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-purple-500" 
                                                    style={{ width: `${((user.language_proficiency?.writing_score || 0) / (formData.test_type === "IELTS" ? 9 : 30)) * 100}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}