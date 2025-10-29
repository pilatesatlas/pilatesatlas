import { useState, useMemo } from "react";
import { studios } from "@/data/studios";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("all");

  const countries = useMemo(() => {
    const uniqueCountries = Array.from(new Set(studios.map(s => s.country)));
    return ["all", ...uniqueCountries.sort()];
  }, []);

  const filteredStudios = useMemo(() => {
    return studios.filter(studio => {
      const matchesSearch = searchQuery === "" || 
        studio.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        studio.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        studio.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        studio.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCountry = selectedCountry === "all" || studio.country === selectedCountry;
      
      return matchesSearch && matchesCountry;
    });
  }, [searchQuery, selectedCountry]);

  return (
    <div style={{ 
      maxWidth: "900px", 
      margin: "0 auto", 
      padding: "20px",
      fontFamily: "monospace, sans-serif",
      backgroundColor: "#ffffff"
    }}>
      <div style={{ 
        borderBottom: "2px solid #000", 
        paddingBottom: "10px", 
        marginBottom: "20px" 
      }}>
        <h1 style={{ 
          fontSize: "24px", 
          fontWeight: "bold", 
          margin: "0 0 5px 0",
          color: "#000"
        }}>
          Pilates Atlas
        </h1>
        <p style={{ 
          margin: "0", 
          fontSize: "14px",
          color: "#666"
        }}>
          Worldwide Pilates studio directory
        </p>
      </div>

      <div style={{ 
        backgroundColor: "#f0f0f0", 
        padding: "15px", 
        marginBottom: "20px",
        border: "1px solid #ccc"
      }}>
        <form onSubmit={(e) => e.preventDefault()}>
          <div style={{ marginBottom: "10px" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "5px",
              fontSize: "14px",
              fontWeight: "bold"
            }}>
              Search by studio, area or city (e.g. Lisbon, SoHo)
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "8px",
                fontSize: "14px",
                border: "1px solid #999",
                fontFamily: "inherit"
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
            <div style={{ flex: 1 }}>
              <label style={{ 
                display: "block", 
                marginBottom: "5px",
                fontSize: "14px",
                fontWeight: "bold"
              }}>
                Country
              </label>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  fontSize: "14px",
                  border: "1px solid #999",
                  backgroundColor: "#fff",
                  fontFamily: "inherit"
                }}
              >
                {countries.map(country => (
                  <option key={country} value={country}>
                    {country === "all" ? "All countries" : country}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCountry("all");
              }}
              style={{
                padding: "8px 16px",
                fontSize: "14px",
                backgroundColor: "#fff",
                border: "1px solid #999",
                cursor: "pointer",
                fontFamily: "inherit"
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      <div style={{ marginBottom: "10px", fontSize: "14px", color: "#666" }}>
        {filteredStudios.length} {filteredStudios.length === 1 ? "studio" : "studios"} found
      </div>

      <div>
        {filteredStudios.map((studio, index) => (
          <div 
            key={index}
            style={{ 
              borderBottom: "1px solid #ddd",
              paddingTop: "15px",
              paddingBottom: "15px"
            }}
          >
            <h3 style={{ 
              margin: "0 0 5px 0",
              fontSize: "16px",
              fontWeight: "bold"
            }}>
              <a 
                href={studio.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{ 
                  color: "#0000EE",
                  textDecoration: "underline"
                }}
              >
                {studio.name}
              </a>
            </h3>
            <div style={{ 
              fontSize: "14px", 
              color: "#000",
              marginBottom: "5px"
            }}>
              {studio.location} — {studio.city}
            </div>
            <div style={{ 
              fontSize: "14px", 
              color: "#666",
              fontStyle: "italic"
            }}>
              {studio.description}
            </div>
            <div style={{ fontSize: "12px", color: "#999", marginTop: "5px" }}>
              <strong>Area:</strong> {studio.location} | <strong>Website:</strong>{" "}
              <a 
                href={studio.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0000EE" }}
              >
                {studio.website.replace('https://', '').replace('http://', '').replace('www.', '')}
              </a>
            </div>
          </div>
        ))}
      </div>

      {filteredStudios.length === 0 && (
        <div style={{ 
          padding: "40px 20px", 
          textAlign: "center",
          color: "#666",
          fontSize: "14px"
        }}>
          No studios found. Try adjusting your search.
        </div>
      )}
    </div>
  );
};

export default Index;
