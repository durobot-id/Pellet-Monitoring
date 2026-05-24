"use client";

import { useState, useEffect, useRef } from "react";
import { db, isFirebaseConfigured } from "../lib/firebase";
import { ref, onValue, set } from "firebase/database";

const DEFAULT_THRESHOLDS = {
  ideal_min: 10,
  ideal_max: 11,
};

export function useFirebaseData() {
  const [loading, setLoading] = useState(true);
  const [firebaseConnected, setFirebaseConnected] = useState(false);
  const [sensorOnline, setSensorOnline] = useState(false);
  
  // Realtime sensor value (humidity only, no temperature)
  const [sensor, setSensor] = useState({
    humidity: 10.5,
    time: "",
    timestamp: Date.now(),
  });
  
  // History data
  const [history, setHistory] = useState([]);
  
  // Threshold settings
  const [thresholds, setThresholds] = useState(DEFAULT_THRESHOLDS);
  
  // Mode info
  const [isDemoMode, setIsDemoMode] = useState(!isFirebaseConfigured);

  // References for values to use in intervals without re-triggering effects
  const sensorRef = useRef(sensor);
  const historyRef = useRef(history);
  const thresholdsRef = useRef(thresholds);

  useEffect(() => {
    sensorRef.current = sensor;
  }, [sensor]);

  useEffect(() => {
    historyRef.current = history;
  }, [history]);

  useEffect(() => {
    thresholdsRef.current = thresholds;
  }, [thresholds]);

  // 1. Firebase Listeners
  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setLoading(false);
      setIsDemoMode(true);
      return;
    }

    setLoading(true);

    // Reset Status_alat to false initially on load/refresh
    set(ref(db, "Status_alat"), false).catch((err) => {
      console.error("Failed to write initial false to Status_alat:", err);
    });

    // Track Firebase Connection
    const connectedRef = ref(db, ".info/connected");
    const unsubConnected = onValue(connectedRef, (snap) => {
      const connected = snap.val() === true;
      setFirebaseConnected(connected);
    }, (err) => {
      console.error("Firebase connection error:", err);
      setIsDemoMode(true);
      setLoading(false);
    });

    // Track Live Tool Status (Status_alat at root)
    const statusAlatRef = ref(db, "Status_alat");
    const unsubStatusAlat = onValue(statusAlatRef, (snapshot) => {
      const val = snapshot.val();
      setSensorOnline(val === true);
    }, (err) => {
      console.error("Status_alat read error:", err);
    });

    // Track Live Sensor Node
    const sensorDbRef = ref(db, "sensor");
    const unsubSensor = onValue(sensorDbRef, (snapshot) => {
      const val = snapshot.val();
      if (val) {
        const now = Date.now();
        const parsedVal = {
          humidity: Number(val.humidity ?? 0),
          time: val.time ? String(val.time) : "",
          timestamp: now, // Generate timestamp locally
        };
        setSensor((prev) => ({
          ...prev,
          humidity: parsedVal.humidity,
          time: parsedVal.time,
          timestamp: parsedVal.timestamp,
        }));

        // Accumulate history locally
        setHistory((prev) => {
          if (prev.length === 0) {
            // Prepopulate 20 items leading to this to initialize chart beautifully
            const initHistory = [];
            const startTime = now - 20 * 5000;
            for (let i = 0; i < 20; i++) {
              initHistory.push({
                id: `local-init-${startTime + i * 5000}`,
                humidity: parsedVal.humidity,
                timestamp: startTime + i * 5000,
              });
            }
            return initHistory;
          }
          const lastItem = prev[prev.length - 1];
          
          // If less than 5 seconds have passed, update the last item to prevent chart flooding
          if (now - lastItem.timestamp < 5000) {
            const updated = [...prev];
            updated[updated.length - 1] = {
              ...lastItem,
              humidity: parsedVal.humidity,
            };
            return updated;
          }
          
          // Append new point
          const updated = [...prev, {
            id: `local-${now}`,
            humidity: parsedVal.humidity,
            timestamp: now,
          }];
          return updated.slice(-20);
        });

        setLoading(false);
      }
    }, (err) => {
      console.error("Sensor read error, falling back to simulator:", err);
      setIsDemoMode(true);
      setLoading(false);
    });

    // Track Live Threshold Settings
    const settingsDbRef = ref(db, "settings/humidity_threshold");
    const unsubSettings = onValue(settingsDbRef, (snapshot) => {
      const val = snapshot.val();
      if (val) {
        setThresholds({
          ideal_min: Number(val.ideal_min ?? DEFAULT_THRESHOLDS.ideal_min),
          ideal_max: Number(val.ideal_max ?? DEFAULT_THRESHOLDS.ideal_max),
        });
      }
    });

    return () => {
      unsubConnected();
      unsubStatusAlat();
      unsubSensor();
      unsubSettings();
    };
  }, []);

  // 2. Local Simulator (Dummy Data Fallback)
  useEffect(() => {
    if (!isDemoMode) return;

    const formatTimeStr = (date) => {
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`;
    };

    // Generate initial history (20 items)
    const now = Date.now();
    const mockHistory = [];
    let humBase = 10.5;

    for (let i = 19; i >= 0; i--) {
      const t = now - i * 5000; // 5 seconds apart
      humBase += (Math.random() - 0.5) * 0.4;
      humBase = Math.min(Math.max(humBase, 9.0), 12.5);

      mockHistory.push({
        id: `mock-${t}`,
        humidity: parseFloat(humBase.toFixed(1)),
        timestamp: t,
      });
    }

    setHistory(mockHistory);
    const lastMock = mockHistory[mockHistory.length - 1];
    setSensor({
      humidity: lastMock.humidity,
      time: formatTimeStr(new Date(lastMock.timestamp)),
      timestamp: lastMock.timestamp,
    });
    setSensorOnline(true);
    setFirebaseConnected(false); // Firebase is offline since we are in demo mode
    setLoading(false);

    // Dynamic update simulator every 2.5 seconds
    const interval = setInterval(() => {
      const lastSensor = sensorRef.current;

      const randomFactor = Math.random();
      let humidityChange = (randomFactor - 0.5) * 0.5;
      
      // Tendency to return to middle to avoid going out of bounds
      if (lastSensor.humidity < 9.5) humidityChange += 0.15;
      if (lastSensor.humidity > 12.0) humidityChange -= 0.15;

      const newHum = parseFloat(Math.max(8.5, Math.min(13.0, lastSensor.humidity + humidityChange)).toFixed(1));
      const newTime = Date.now();

      const newReading = {
        id: `mock-${newTime}`,
        humidity: newHum,
        time: formatTimeStr(new Date(newTime)),
        timestamp: newTime,
      };

      setSensor(newReading);
      setSensorOnline(true);

      setHistory((prev) => {
        const updated = [...prev.slice(1), newReading];
        return updated;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isDemoMode]);

  // Save Threshold Handler
  const updateThresholds = async (newThresholds) => {
    const validated = {
      ideal_min: parseFloat(newThresholds.ideal_min),
      ideal_max: parseFloat(newThresholds.ideal_max),
    };

    setThresholds(validated);

    if (!isDemoMode && db) {
      try {
        await set(ref(db, "settings/humidity_threshold"), validated);
      } catch (err) {
        console.error("Failed to save thresholds to Firebase:", err);
        alert("Gagal menyimpan pengaturan ke Firebase.");
      }
    } else {
      // In demo mode, save to localStorage
      localStorage.setItem("local_humidity_threshold", JSON.stringify(validated));
    }
  };

  // Load local thresholds on startup if in demo mode
  useEffect(() => {
    if (isDemoMode) {
      const local = localStorage.getItem("local_humidity_threshold");
      if (local) {
        try {
          setThresholds(JSON.parse(local));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, [isDemoMode]);

  // Helper to determine category
  const getCategory = (humidity, customThresh = thresholds) => {
    const { ideal_min, ideal_max } = customThresh;
    if (humidity < ideal_min) return "KERING";
    if (humidity > ideal_max) return "BASAH";
    return "IDEAL";
  };

  // Reset Status_alat to false manually (refresh button action)
  const resetStatusAlat = async () => {
    if (!isDemoMode && db) {
      try {
        await set(ref(db, "Status_alat"), false);
      } catch (err) {
        console.error("Failed to reset Status_alat:", err);
      }
    } else {
      // Demo simulator reset behavior
      setSensorOnline(false);
      setTimeout(() => setSensorOnline(true), 2000);
    }
  };

  return {
    loading,
    sensor,
    history,
    thresholds,
    firebaseConnected,
    sensorOnline,
    isDemoMode,
    updateThresholds,
    getCategory,
    setDemoMode: setIsDemoMode,
    resetStatusAlat,
  };
}
