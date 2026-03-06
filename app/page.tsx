"use client";

import { useState } from "react";
import Computer from "../components/Computer";
import LoadingScreen from "../components/LoadingScreen";

export default function Page() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered && <LoadingScreen onEnter={() => setEntered(true)} />}
      {entered && <Computer />}
    </>
  );

}

