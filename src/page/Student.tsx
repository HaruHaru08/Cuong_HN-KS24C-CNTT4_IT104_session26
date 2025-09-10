// import React from 'react'

import { useState, type ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";

export default function Student() {
  const [studentName, setstudentName] = useState("");
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setstudentName(e.target.value);
  };
  const [name, setSearchParamName] = useSearchParams();
  const handleClick = () => {
    setSearchParamName({
      studentNames: studentName,
    });
  };
  return (
    <div>
      <h1>Trang Quan ly Sinh Vien</h1>
      <input
        type="text"
        placeholder="Nhap tu khoa tim kiem"
        onChange={handleChange}
      />
      <button onClick={handleClick}>Tim kiem</button>
      <p>Name:{name.get("studentNames")}</p>
    </div>
  );
}
