import React, { useState, useEffect } from "react";
import { Cloud, Search, Loader } from "lucide-react";

export default function WeatherPage() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState("");

  // Fetch weather data from backend
  const fetchWeather = async (latitude, longitude, locationName) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `http://localhost:8000/api/weather/?latitude=${latitude}&longitude=${longitude}&location_name=${encodeURIComponent(locationName)}`
      );

      if (!response.ok) {
        throw new Error("Weather API error");
      }

      const data = await response.json();
      
      setWeatherData({
        location: data.location,
        current: data.current,
        hourly: data.hourly,
        daily: data.daily,
      });
    } catch (err) {
      setError("Failed to fetch weather data. Please try again.");
      console.error("Weather fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Get coordinates from location name using backend geocoding
  const searchLocation = async (locationName) => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:8000/api/search-location/?location_name=${encodeURIComponent(locationName)}`
      );
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        const result = data.results[0];
        await fetchWeather(
          result.latitude,
          result.longitude,
          `${result.name}, ${result.country}`
        );
      } else {
        setError("Location not found. Please try another location.");
        setLoading(false);
      }
    } catch (err) {
      setError("Error searching location. Please try again.");
      console.error("Geocoding error:", err);
      setLoading(false);
    }
  };

  // Initial load - fetch weather for Chapagaun, Lalitpur
  useEffect(() => {
    fetchWeather(27.6804, 85.3221, "Chapagaun, Lalitpur, Nepal");
  }, []);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      searchLocation(searchInput.trim());
      setSearchInput("");
    }
  };

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #FF8C42 0%, #FF6B6B 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <div style={{ textAlign: "center", color: "white" }}>
          <Loader size={48} style={{ animation: "spin 1s linear infinite", margin: "0 auto 20px" }} />
          <p style={{ fontSize: "18px" }}>Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (error || !weatherData) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #FF8C42 0%, #FF6B6B 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}>
        <div style={{
          background: "white",
          padding: "30px",
          borderRadius: "16px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}>
          <p style={{ fontSize: "18px", color: "#FF6B6B", marginBottom: "20px" }}>
            {error || "Unable to load weather data"}
          </p>
          <button
            onClick={() => fetchWeather(27.6804, 85.3221, "Chapagaun, Lalitpur, Nepal")}
            style={{
              background: "linear-gradient(135deg, #FF8C42 0%, #FF6B6B 100%)",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const current = weatherData.current;
  
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #FF8C42 0%, #FF6B6B 100%)",
      padding: "40px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{ maxWidth: "1000px", width: "100%" }}>
        {/* Main Weather Card */}
        <div style={{
          background: "linear-gradient(135deg, #ffffff 0%, #f0f4ff 100%)",
          borderRadius: "24px",
          padding: "40px",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
          marginBottom: "30px",
        }}>
          {/* Today's Weather Summary */}
          <div style={{
            background: "linear-gradient(135deg, #FF8C42 0%, #FF6B6B 100%)",
            borderRadius: "16px",
            padding: "30px",
            marginBottom: "30px",
            color: "white",
            textAlign: "center",
          }}>
            <p style={{ fontSize: "14px", margin: "0 0 10px 0", opacity: "0.9" }}>
              TODAY'S WEATHER - {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px" }}>
              <div>
                <div style={{ fontSize: "60px", fontWeight: "bold", lineHeight: "1", marginBottom: "5px" }}>
                  {Math.round(weatherData.daily.temperature_2m_max[0])}°C
                </div>
                <p style={{ fontSize: "14px", margin: 0, opacity: "0.9" }}>
                  Partly Cloudy
                </p>
              </div>
              <div style={{ fontSize: "80px" }}>⛅</div>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} style={{ marginBottom: "30px" }}>
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search location..."
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  border: "2px solid #FF8C42",
                  borderRadius: "8px",
                  fontSize: "16px",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "linear-gradient(135deg, #FF8C42 0%, #FF6B6B 100%)",
                  color: "white",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "16px",
                  fontWeight: "600",
                }}
              >
                <Search size={20} /> Search
              </button>
            </div>
          </form>

          {/* Header Info */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "40px",
            flexWrap: "wrap",
            gap: "20px",
          }}>
            <div>
              <h2 style={{
                fontSize: "32px",
                fontWeight: "bold",
                margin: "0 0 5px 0",
                color: "#333",
              }}>
                {weatherData.location}
              </h2>
              <p style={{ fontSize: "14px", color: "#888", margin: 0 }}>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                justifyContent: "flex-end",
                marginBottom: "5px",
              }}>
                <span style={{ fontSize: "32px" }}>⛅</span>
                <span style={{
                  fontSize: "16px",
                  color: "#666",
                  fontWeight: "500",
                }}>
                  Partly Cloudy
                </span>
              </div>
            </div>
          </div>

          {/* Current Temperature */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}>
            {/* Current Temperature Card */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "30px",
              background: "linear-gradient(135deg, #FF8C42 0%, #FF6B6B 100%)",
              borderRadius: "16px",
              color: "white",
              boxShadow: "0 10px 25px rgba(255, 107, 107, 0.2)",
            }}>
              <p style={{ fontSize: "12px", margin: "0 0 10px 0", opacity: "0.9" }}>
                CURRENT READING
              </p>
              <div style={{
                fontSize: "48px",
                fontWeight: "bold",
                lineHeight: "1",
              }}>
                {Math.round(current.temperature_2m)}°C
              </div>
              <p style={{ fontSize: "12px", marginTop: "10px", opacity: "0.9" }}>
                Current
              </p>
            </div>

            {/* Minimum Temperature Card */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "30px",
              background: "linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)",
              borderRadius: "16px",
              color: "white",
              boxShadow: "0 10px 25px rgba(74, 144, 226, 0.2)",
            }}>
              <p style={{ fontSize: "12px", margin: "0 0 10px 0", opacity: "0.9" }}>
                MINIMUM TEMP
              </p>
              <div style={{
                fontSize: "48px",
                fontWeight: "bold",
                lineHeight: "1",
              }}>
                {Math.round(weatherData.daily.temperature_2m_min[0])}°C
              </div>
              <p style={{ fontSize: "12px", marginTop: "10px", opacity: "0.9" }}>
                Today's Low
              </p>
            </div>

            {/* Maximum Temperature Card */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "30px",
              background: "linear-gradient(135deg, #F5A623 0%, #E8860B 100%)",
              borderRadius: "16px",
              color: "white",
              boxShadow: "0 10px 25px rgba(245, 166, 35, 0.2)",
            }}>
              <p style={{ fontSize: "12px", margin: "0 0 10px 0", opacity: "0.9" }}>
                MAXIMUM TEMP
              </p>
              <div style={{
                fontSize: "48px",
                fontWeight: "bold",
                lineHeight: "1",
              }}>
                {Math.round(weatherData.daily.temperature_2m_max[0])}°C
              </div>
              <p style={{ fontSize: "12px", marginTop: "10px", opacity: "0.9" }}>
                Today's High
              </p>
            </div>
          </div>

          {/* Weather Details */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "15px",
            marginBottom: "40px",
          }}>
            <div style={{
              padding: "20px",
              background: "#f8f9ff",
              borderRadius: "12px",
              textAlign: "center",
            }}>
              <p style={{ fontSize: "12px", color: "#888", margin: "0 0 8px 0" }}>
                Humidity
              </p>
              <p style={{ fontSize: "20px", fontWeight: "bold", color: "#333", margin: 0 }}>
                {current.relative_humidity_2m}%
              </p>
            </div>
            <div style={{
              padding: "20px",
              background: "#f8f9ff",
              borderRadius: "12px",
              textAlign: "center",
            }}>
              <p style={{ fontSize: "12px", color: "#888", margin: "0 0 8px 0" }}>
                Wind Speed
              </p>
              <p style={{ fontSize: "20px", fontWeight: "bold", color: "#333", margin: 0 }}>
                {Math.round(current.wind_speed_10m)} km/h
              </p>
            </div>
            <div style={{
              padding: "20px",
              background: "#f8f9ff",
              borderRadius: "12px",
              textAlign: "center",
            }}>
              <p style={{ fontSize: "12px", color: "#888", margin: "0 0 8px 0" }}>
                Condition
              </p>
              <p style={{ fontSize: "18px", fontWeight: "bold", color: "#FF8C42", margin: 0 }}>
                Partly Cloudy
              </p>
            </div>
          </div>

          {/* 7-Day Forecast */}
          <div>
            <h3 style={{
              fontSize: "18px",
              fontWeight: "bold",
              marginBottom: "20px",
              color: "#333",
            }}>
              7-Day Forecast
            </h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
              gap: "15px",
            }}>
              {weatherData.daily.time.slice(0, 7).map((date, idx) => (
                <div
                  key={date}
                  style={{
                    padding: "15px",
                    background:
                      idx === 0
                        ? "linear-gradient(135deg, #FF8C42 0%, #FF6B6B 100%)"
                        : "#f8f9ff",
                    borderRadius: "12px",
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    color: idx === 0 ? "white" : "#333",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow =
                      "0 10px 25px rgba(255, 107, 107, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <p style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    margin: "0 0 8px 0",
                    opacity: idx === 0 ? 1 : 0.7,
                  }}>
                    {new Date(date).toLocaleDateString("en-US", { weekday: "short" })}
                  </p>
                  <p style={{ fontSize: "24px", margin: "8px 0" }}>⛅</p>
                  <p style={{ fontSize: "14px", fontWeight: "bold", margin: "8px 0 0 0" }}>
                    {Math.round(weatherData.daily.temperature_2m_max[idx])}°C
                  </p>
                  <p style={{
                    fontSize: "12px",
                    opacity: "0.8",
                    margin: "4px 0 0 0",
                  }}>
                    {Math.round(weatherData.daily.temperature_2m_min[idx])}°C
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hourly Forecast */}
        <div style={{
          background: "linear-gradient(135deg, #ffffff 0%, #f0f4ff 100%)",
          borderRadius: "24px",
          padding: "40px",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
        }}>
          <h3 style={{
            fontSize: "18px",
            fontWeight: "bold",
            marginBottom: "20px",
            color: "#333",
          }}>
            Hourly Forecast (Next 24 Hours)
          </h3>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
            gap: "15px",
            overflowX: "auto",
            paddingBottom: "10px",
          }}>
            {weatherData.hourly.time.slice(0, 24).map((time, idx) => (
              <div
                key={time}
                style={{
                  padding: "15px",
                  background: "#f8f9ff",
                  borderRadius: "12px",
                  textAlign: "center",
                  borderLeft: "4px solid #FF8C42",
                  minWidth: "100px",
                }}
              >
                <p style={{ fontSize: "12px", color: "#888", margin: "0 0 8px 0", fontWeight: "600" }}>
                  {new Date(time).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p style={{ fontSize: "20px", margin: "8px 0" }}>☁️</p>
                <p style={{ fontSize: "16px", fontWeight: "bold", color: "#333", margin: "8px 0 0 0" }}>
                  {Math.round(weatherData.hourly.temperature_2m[idx])}°C
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
