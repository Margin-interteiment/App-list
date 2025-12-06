"use client";

import React from "react";
import Link from "next/link";
import { Brewery } from "../../stores/useBreweries";
import styles from "./BreweryCard.module.css";

type Props = {
  brewery: Brewery;
  selected?: boolean;
  onRightClick?: (e: React.MouseEvent) => void;
};

export default function BreweryCard({ brewery, selected, onRightClick }: Props) {
  return (
    <div
      className={`${styles.card} ${selected ? styles.selected : ""}`}
      onContextMenu={(e) => {
        e.preventDefault();
        onRightClick?.(e);
      }}
    >
      <Link href={`/brewery/${brewery.id}`} className={styles.leftClickArea}>
        <h3>{brewery.name}</h3>

        <div className={styles.meta}>
          <span>
            {brewery.city}
            {brewery.state ? `, ${brewery.state}` : ""}
          </span>
          {brewery.brewery_type && <span>{brewery.brewery_type}</span>}
        </div>

        {brewery.street && (
          <p className={styles.address}>{brewery.street}</p>
        )}
      </Link>

      <div className={styles.hint}>
        <small>Left click — open details | Right click — select</small>
      </div>
    </div>
  );
}
