"use client";

import { useEffect } from "react";
import startMotion from "./startMotion";

export default function ScrollMotion() {
  useEffect(() => startMotion(), []);
  return null;
}
