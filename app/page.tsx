"use client";

import React, { useEffect, useRef } from "react";
import { useBreweries } from "../stores/useBreweries";
import BreweryCard from "./components/BreweryCard";
import styles from "./styles/Home.module.css";

export default function Home() {
  const { 
    list, 
    init, 
    loading, 
    selected,
    toggleSelect, 
    deleteSelected, 
    shiftWindowByFive 
  } = useBreweries();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const isScrollingRef = useRef(false);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    init();
  }, [init]);

  useEffect(() => {}, [list.length, loading]);

  function onScroll(e: React.UIEvent) {
    if (isScrollingRef.current) return;

    const el = e.currentTarget;
    const threshold = 50;

    if (el.scrollTop + el.clientHeight >= el.scrollHeight - threshold) {
      isScrollingRef.current = true;
      shiftWindowByFive().finally(() => {
        isScrollingRef.current = false;
      });
    }
  }

  const selectedCount = Object.keys(selected).length;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Brewery List</h1>
          <p className={styles.stats}>
            Total: {list.length} | Selected: {selectedCount}
          </p>
        </div>
        {selectedCount > 0 && (
          <button className={styles.deleteBtn} onClick={() => deleteSelected()}>
            Delete ({selectedCount})
          </button>
        )}
      </header>

      <div
        ref={containerRef}
        className={styles.listViewport}
        onScroll={onScroll}
        role="list"
      >
        {loading && list.length === 0 ? (
          <div className={styles.loading}>
            <div>Loading breweries...</div>
            <div style={{ fontSize: "14px", marginTop: "8px", color: "#9ca3af" }}>
              Check your browser console
            </div>
          </div>
        ) : list.length === 0 && !loading ? (
          <div className={styles.loading}>
            <div>The list is empty</div>
            <div style={{ fontSize: "14px", marginTop: "8px", color: "#9ca3af" }}>
              Click the button to load data
            </div>
            <button
              onClick={() => init()}
              style={{
                marginTop: "16px",
                padding: "10px 20px",
                backgroundColor: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Load data
            </button>
          </div>
        ) : (
          list.map((b) => (
            <BreweryCard
              key={b.id}
              brewery={b}
              selected={!!selected[b.id]}
              onRightClick={(e) => {
                e.preventDefault();
                toggleSelect(b.id);
              }}
            />
          ))
        )}
        {loading && list.length > 0 && (
          <div className={styles.loadingMore}>Loading more breweries...</div>
        )}
      </div>

      <footer className={styles.footer}>
        <p>Scroll down to load more</p>
      </footer>
    </div>
  );
}
