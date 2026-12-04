"use client";

import { useSyncExternalStore } from "react";

const eventName = "horror-map-auth";

export function getToken() {
  return window.localStorage.getItem("token");
}

export function setToken(token) {
  if (token) window.localStorage.setItem("token", token);
  else window.localStorage.removeItem("token");
  window.dispatchEvent(new Event(eventName));
}

function subscribe(callback) {
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener("storage", callback);
  };
}

export default function useAuth() {
  return useSyncExternalStore(subscribe, getToken, () => null);
}
