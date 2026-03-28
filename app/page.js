"use client";

import { useState } from "react";
import "./globals.css";

export default function Home() {
  const [text, setText] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("상담 내역을 입력해주세요.");
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "분석 요청에 실패했습니다.");
      }

      setResults(data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>CS 상담 내역 분석기</h1>
        <p className="subtitle">쿠팡 CS 상담 내역을 붙여넣고 분석하세요</p>
      </header>

      <section className="card">
        <label htmlFor="cs-text">상담 내역</label>
        <textarea
          id="cs-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="상담 내역 텍스트를 여기에 붙여넣으세요..."
          rows={12}
        />
        <button onClick={handleAnalyze} disabled={loading}>
          {loading ? "분석 중..." : "분석하기"}
        </button>
      </section>

      {error && <div className="error">{error}</div>}

      {results && (
        <section className="result-section card">
          <h2>분석 결과</h2>
          <table>
            <thead>
              <tr>
                <th className="center">#</th>
                <th>분석 항목</th>
                <th className="center">결과</th>
                <th>판단 근거</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={i}>
                  <td className="center">{i + 1}</td>
                  <td>{r.item}</td>
                  <td className="center">
                    <span className={`badge ${r.value === "Y" ? "yes" : "no"}`}>
                      {r.value}
                    </span>
                  </td>
                  <td className="reason">{r.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
