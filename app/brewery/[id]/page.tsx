"use client";

import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Brewery } from "../../../stores/useBreweries";

export default function BreweryPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [brewery, setBrewery] = useState<Brewery | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchBrewery = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await fetch(
          `https://api.openbrewerydb.org/v1/breweries/${id}`
        );
        if (!response.ok) throw new Error();

        const data = await response.json();
        setBrewery(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBrewery();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <h2 style={{ fontSize: 22, color: "#4b5563" }}>Loading...</h2>
      </div>
    );
  }

  if (error || !brewery) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <h2 style={{ fontSize: 22, color: "#dc2626", marginBottom: 16 }}>
          Load error
        </h2>
        <p style={{ color: "#6b7280", marginBottom: 20 }}>
          Failed to load data
        </p>
        <button
          onClick={() => router.back()}
          style={{
            padding: "10px 20px",
            background: "#1d4ed8",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 15,
            transition: "0.2s",
          }}
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 850, margin: "0 auto", padding: 32 }}>
      <button
        onClick={() => router.back()}
        style={{
          marginBottom: 24,
          padding: "10px 18px",
          border: "none",
          borderRadius: 8,
          background: "#3b82f6",
          color: "#fff",
          cursor: "pointer",
          fontSize: 14,
          fontWeight: 600,
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          transition: "all 0.2s ease-in-out",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#2563eb")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "#3b82f6")}
      >
        Back to list
      </button>

      <div
        style={{
          background: "#ffffff",
          border: "1px solid #d1d5db",
          borderRadius: 14,
          padding: 32,
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        }}
      >
        <h1
          style={{
            fontSize: 32,
            marginBottom: 24,
            fontWeight: 700,
            color: "#111827",
          }}
        >
          {brewery.name}
        </h1>

        <div style={{ display: "grid", gap: 16, color: "#374151" }}>
          {brewery.brewery_type && (
            <div
              style={{
                padding: 16,
                background: "#e0f2fe",
                borderRadius: 8,
                border: "1px solid #bae6fd",
              }}
            >
              <strong>Brewery type:</strong>
              <div style={{ marginTop: 4, fontSize: 17, fontWeight: 600 }}>
                {brewery.brewery_type}
              </div>
            </div>
          )}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {brewery.street && (
              <div
                style={{
                  padding: 16,
                  background: "#f3f4f6",
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                }}
              >
                <strong>Street:</strong>
                <div>{brewery.street}</div>
              </div>
            )}

            {brewery.city && (
              <div
                style={{
                  padding: 16,
                  background: "#f3f4f6",
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                }}
              >
                <strong>City:</strong>
                <div>{brewery.city}</div>
              </div>
            )}

            {brewery.state && (
              <div
                style={{
                  padding: 16,
                  background: "#f3f4f6",
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                }}
              >
                <strong>State:</strong>
                <div>{brewery.state}</div>
              </div>
            )}

            {brewery.country && (
              <div
                style={{
                  padding: 16,
                  background: "#f3f4f6",
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                }}
              >
                <strong>Country:</strong>
                <div>{brewery.country}</div>
              </div>
            )}
          </div>

          {brewery.website_url && (
            <div
              style={{
                padding: 18,
                background: "#eef2ff",
                borderRadius: 8,
                border: "1px solid #c7d2fe",
              }}
            >
              <strong>Website:</strong>
              <div style={{ marginTop: 6 }}>
                <a
                  href={brewery.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#1d4ed8", fontSize: 16, fontWeight: 500 }}
                >
                  {brewery.website_url}
                </a>
              </div>
            </div>
          )}
        </div>

        <div
          style={{
            marginTop: 28,
            padding: 16,
            background: "#fef9c3",
            borderRadius: 8,
            border: "1px solid #fde047",
            fontSize: 15,
            color: "#854d0e",
          }}
        >
          <strong>ID:</strong> {brewery.id}
        </div>
      </div>
    </div>
  );
}
