import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/RegisterComplaint.css";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import {
  FaClipboardList,
  FaRobot,
  FaCrosshairs,
  FaImage,
  FaCheckCircle,
  FaUpload,
  FaPaperPlane,
} from "react-icons/fa";

// Fix Leaflet marker icon
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ChangeMapView({ latitude, longitude }) {
  const map = useMap();

  if (latitude && longitude) {
    map.setView([Number(latitude), Number(longitude)], 16);
  }

  return null;
}

function RegisterComplaint() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [priority, setPriority] = useState("");

  const [aiCategory, setAiCategory] = useState("");
  const [aiPriority, setAiPriority] = useState("");
  const [aiDepartment, setAiDepartment] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setLatitude(lat);
        setLongitude(lng);

        alert("Location captured successfully.");
      },
      (error) => {
        console.log("Location Error:", error);
        alert("Unable to get your location. Please allow location permission.");
      }
    );
  };

  const getAISuggestion = async () => {
    if (!description.trim()) {
      alert("Please enter complaint description first.");
      return;
    }

    try {
      setAiLoading(true);

      const response = await api.post("/ai/predict", {
        description: description,
      });

      setAiCategory(response.data.category);
      setAiPriority(response.data.priority);
      setAiDepartment(response.data.department);

      setCategory(response.data.category);
      setPriority(response.data.priority);
    } catch (error) {
      console.log("AI Error:", error);
      alert("AI suggestion failed. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  const registerComplaint = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      let imageUrl = "";

      if (image) {
        const formData = new FormData();

        formData.append("file", image);

        const uploadResponse = await api.post(
          "/complaints/upload",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        imageUrl = uploadResponse.data;
      }

      const complaint = {
        title: title,
        description: description,
        category: category,
        location: location,
        priority: priority,
        userId: user.id,
        imageUrl: imageUrl,
        aiSuggestedDepartment: aiDepartment,
        latitude: latitude ? Number(latitude) : null,
        longitude: longitude ? Number(longitude) : null,
      };

      await api.post("/complaints", complaint);

      alert("Complaint Registered Successfully");

      setTitle("");
      setDescription("");
      setCategory("");
      setLocation("");
      setPriority("");

      setAiCategory("");
      setAiPriority("");
      setAiDepartment("");

      setLatitude("");
      setLongitude("");

      setImage(null);
      setImagePreview("");
    } catch (error) {
      console.log("Upload/Register Error:", error);
      console.log("Response:", error.response);

      const message =
        error.response?.data ||
        error.message ||
        "Failed to Register Complaint";

      alert("Failed: " + message);
    }
  };

  return (
    <div className="register-page">

      {/* PAGE HEADER */}

      <Link to="/citizen" className="back-dashboard">
  ← Back to Dashboard
</Link>
      <div className="register-page-header">
        <div className="header-icon">
          <FaClipboardList />
        </div>

        <div>
          <span className="page-label">CIVICCARE CITIZEN PORTAL</span>
          <h1>Register a Complaint</h1>
          <p>
            Report a public issue and provide the details needed for faster
            resolution.
          </p>
        </div>
      </div>

      <div className="register-form-card">

        {/* =========================================
            SECTION 1 - COMPLAINT DETAILS
        ========================================= */}

        <section className="form-section">

          <div className="section-heading">
            <div className="section-number">01</div>

            <div>
              <h2>Complaint Details</h2>
              
            </div>
          </div>

          <div className="form-group">
            <label>Complaint Title</label>

            <input
              type="text"
              placeholder="Enter a short title for your complaint"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              placeholder="Describe the issue clearly, including any important details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="ai-button"
            onClick={getAISuggestion}
            disabled={aiLoading}
          >
            <FaRobot />

            <span>
              {aiLoading
                ? "Analyzing Complaint..."
                : "Get AI Suggestion"}
            </span>
          </button>

        </section>


        {/* =========================================
            AI ANALYSIS
        ========================================= */}

        {aiCategory && (
          <section className="ai-result-section">

            <div className="ai-result-header">
              <div className="ai-result-icon">
                <FaRobot />
              </div>

              <div>
                <h3>AI Complaint Analysis</h3>
                
              </div>
            </div>

            <div className="ai-result-grid">

              <div className="ai-result-item">
                <span>Category</span>
                <strong>{aiCategory}</strong>
              </div>

              <div className="ai-result-item">
                <span>Priority</span>
                <strong className="ai-priority">
                  {aiPriority}
                </strong>
              </div>

              <div className="ai-result-item">
                <span>Suggested Department</span>
                <strong>{aiDepartment}</strong>
              </div>

            </div>

          </section>
        )}


        {/* =========================================
            SECTION 2 - ISSUE CLASSIFICATION
        ========================================= */}

        <section className="form-section">

          <div className="section-heading">
            <div className="section-number">02</div>

            <div>
              <h2>Issue Classification</h2>
              
            </div>
          </div>

          <div className="two-column-fields">

            <div className="form-group">
              <label>Category</label>

              <input
                type="text"
                placeholder="Example: ROAD, WATER, ELECTRICITY"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Priority</label>

              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="">Select Priority</option>
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
              </select>
            </div>

          </div>

        </section>


        {/* =========================================
            SECTION 3 - LOCATION
        ========================================= */}

        <section className="form-section">

          <div className="section-heading">
            <div className="section-number">03</div>

            <div>
              <h2>Issue Location</h2>
              
            </div>
          </div>

          <div className="location-row">

            <div className="form-group location-input">
              <label>Location</label>

              <input
                type="text"
                placeholder="Enter the issue location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="location-button"
              onClick={getCurrentLocation}
            >
              <FaCrosshairs />
              <span>Use My Current Location</span>
            </button>

          </div>


          {latitude && longitude && (
            <div className="location-captured">

              <div className="location-status">
                <FaCheckCircle />

                <div>
                  <strong>Location Captured</strong>
                  
                </div>
              </div>

              <div className="coordinates">

                <div>
                  <span>Latitude</span>
                  <strong>{latitude}</strong>
                </div>

                <div>
                  <span>Longitude</span>
                  <strong>{longitude}</strong>
                </div>

              </div>

              <div className="map-wrapper">

                <MapContainer
                  center={[
                    Number(latitude),
                    Number(longitude),
                  ]}
                  zoom={16}
                  style={{
                    height: "350px",
                    width: "100%",
                  }}
                >
                  <TileLayer
                    attribution="&copy; OpenStreetMap contributors"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  <ChangeMapView
                    latitude={latitude}
                    longitude={longitude}
                  />

                  <Marker
                    position={[
                      Number(latitude),
                      Number(longitude),
                    ]}
                  >
                    <Popup>
                      Complaint Location
                      <br />
                      Latitude: {latitude}
                      <br />
                      Longitude: {longitude}
                    </Popup>
                  </Marker>

                </MapContainer>

              </div>

            </div>
          )}

        </section>


        {/* =========================================
            SECTION 4 - SUPPORTING IMAGE
        ========================================= */}

        <section className="form-section">

          <div className="section-heading">
            <div className="section-number">04</div>

            <div>
              <h2>Supporting Image</h2>
              
            </div>
          </div>

          <label className="upload-box">

            <FaUpload className="upload-icon" />

            <strong>
              {image ? image.name : "Upload Complaint Image"}
            </strong>

            <span>
              Click here to choose an image from your device
            </span>

            <small>PNG, JPG or JPEG</small>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

          </label>


          {imagePreview && (
            <div className="image-preview">

              <img
                src={imagePreview}
                alt="Complaint Preview"
              />

              <div className="preview-overlay">
                <FaImage />
                <span>Selected Complaint Image</span>
              </div>

            </div>
          )}

        </section>


        {/* =========================================
            SUBMIT
        ========================================= */}

        <div className="submit-section">

          <div className="submit-info">
            <FaCheckCircle />

            <div>
              <strong>Ready to submit?</strong>
              
            </div>
          </div>

          <button
            type="button"
            className="submit-button"
            onClick={registerComplaint}
          >
            <FaPaperPlane />
            Submit Complaint
          </button>

        </div>

      </div>

    </div>
  );
}

export default RegisterComplaint;