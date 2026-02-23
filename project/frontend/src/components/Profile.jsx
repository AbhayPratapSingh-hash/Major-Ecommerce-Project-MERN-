import React, { useState, useEffect } from "react";
import { User, Mail, Camera, Save, X, LogOut } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      try {
        const response = await axios.get("http://localhost:3000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data.user);
        setFormData({
          username: response.data.user.username,
          email: response.data.user.email,
        });
      } catch (error) {
        console.error("Error fetching profile", error);
        if (error.response && error.response.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const data = new FormData();
    data.append("username", formData.username);
    data.append("email", formData.email);
    if (selectedImage) {
      data.append("profileImage", selectedImage);
    }

    try {
      const response = await axios.put(
        "http://localhost:3000/api/auth/profile",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setUser(response.data.user);
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile", error);
      alert("Failed to update profile.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return <div className="min-h-screen flex items-center justify-center bg-[#FDFDFD] text-[#121212]">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#FDFDFD] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-[6px] shadow-sm border border-gray-100 overflow-hidden">
          {/* Header Background */}
          <div className="h-32 bg-[#121212]"></div>

          <div className="px-8 pb-8">
            {/* Profile Image Section */}
            <div className="relative -mt-16 mb-6 flex justify-between items-end">
              <div className="relative group">
                <div className="h-32 w-32 rounded-full border-4 border-white shadow-sm overflow-hidden bg-white">
                  <img
                    src={previewImage || (user.profileImage ? `http://localhost:3000${user.profileImage}` : "https://via.placeholder.com/150")}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                </div>
                {isEditing && (
                  <label className="absolute bottom-0 right-0 bg-[#121212] text-white p-2 rounded-full cursor-pointer shadow-md hover:bg-gray-800 transition-colors">
                    <Camera className="h-4 w-4" />
                    <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                  </label>
                )}
              </div>
              
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2 bg-white border border-gray-300 rounded-[6px] font-medium text-[#121212] hover:bg-gray-50 transition-all shadow-sm"
                >
                  Edit Profile
                </button>
              ) : (
                <div className="flex space-x-3">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="p-2 bg-white border border-gray-300 rounded-[6px] text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Profile Details Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#121212] flex items-center gap-2">
                    <User className="h-4 w-4" /> Full Name
                  </label>
                  <input
                    type="text"
                    value={isEditing ? formData.username : user.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    disabled={!isEditing}
                    className={`w-full px-4 py-3 rounded-[6px] border ${isEditing ? 'border-gray-300 bg-white focus:border-[#121212] focus:ring-0' : 'border-transparent bg-gray-50'} transition-all outline-none`}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#121212] flex items-center gap-2">
                    <Mail className="h-4 w-4" /> Email Address
                  </label>
                  <input
                    type="email"
                    value={isEditing ? formData.email : user.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled={!isEditing}
                    className={`w-full px-4 py-3 rounded-[6px] border ${isEditing ? 'border-gray-300 bg-white focus:border-[#121212] focus:ring-0' : 'border-transparent bg-gray-50'} transition-all outline-none`}
                  />
                </div>
              </div>

              {isEditing && (
                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    className="flex items-center space-x-2 bg-[#121212] text-white px-8 py-3 rounded-[6px] font-medium hover:bg-gray-800 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <Save className="h-5 w-5" />
                    <span>Save Changes</span>
                  </button>
                </div>
              )}
            </form>

            <div className="mt-10 pt-6 border-t border-gray-100">
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-500 hover:text-red-600 transition-colors font-medium"
              >
                <LogOut className="h-5 w-5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;