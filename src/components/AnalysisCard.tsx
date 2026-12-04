"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, CircleHelp, Flower2, Gem, Sparkles } from "lucide-react";
import type { AnalysisResult } from "@/lib/analysis-result";

const stages = [
  "Reading the image",
  "Finding visible details",
  "Preparing your craft notes",
];

export function AnalysisLoadingCard() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setStage((value) => (value + 1) % stages.length),
      2100,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="analysis-loading">
      <div className="loading-art" aria-hidden="true">
        <span className="orbit orbit-one" />
        <span className="orbit orbit-two" />
        <span className="loading-loom" />
        <span className="loading-core">
          <Sparkles size={25} />
        </span>
        <Flower2 className="loading-flower" size={22} />
        <span className="firefly firefly-one" />
        <span className="firefly firefly-two" />
        <span className="firefly firefly-three" />
      </div>
      <span className="eyebrow">A closer look</span>
      <h3>
        {stages[stage]}
        <span className="loading-ellipsis">...</span>
      </h3>
      <p>Noticing patterns and shapes. This can take a few seconds.</p>
      <div className="loading-track">
        <span />
      </div>
    </div>
  );
}

export function AnalysisCard({ result }: { result: AnalysisResult }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setRevealed(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const identified = result.status === "Category identified";
  const craftMatch =
    result.craftMatchType === "none" ? null : result.craftMatch;

  return (
    <div className={`analysis-result ${revealed ? "is-revealed" : ""}`}>
      <div className="result-orb" aria-hidden="true">
        <span>
          <Gem size={24} />
        </span>
        <i />
        <i />
        <i />
      </div>
      <span
        className={`result-status ${identified ? "status-found" : "status-unknown"}`}
      >
        {identified ? <BadgeCheck size={15} /> : <CircleHelp size={15} />}
        {result.status}
      </span>
      <p className="result-kicker">
        {craftMatch
          ? result.craftMatchType === "similar_visual_style"
            ? "Closest visual style"
            : "Possible visual match"
          : "Karigar noticed"}
      </p>
      <h2 className="result-category">{craftMatch || result.category}</h2>
      {craftMatch && (
        <p className="result-match-note">
          Broad category: {result.category}. Visual resemblance only; not
          verified.
        </p>
      )}
      {result.classificationConfidence !== null && (
        <div className="confidence-line">
          <div className="confidence-copy">
            <span>AI-estimated broad-category confidence</span>
            <strong>{result.classificationConfidence}%</strong>
          </div>
          <meter
            className="confidence-meter block h-[5px] w-full border-0 rounded-[5px] bg-[#edf0ed] appearance-none"
            min={0}
            max={100}
            value={result.classificationConfidence}
            aria-label="AI-estimated broad-category confidence"
          />
          <small>Estimate only · not independently calibrated</small>
        </div>
      )}
      <div className="verification-note">
        <Sparkles size={15} />
        <span>{result.verificationStatus}</span>
      </div>
      <p className="result-explanation">{result.explanation}</p>
      {result.matchingIndicators?.length > 0 && (
        <div className="insight-block">
          <h3>
            <span className="insight-icon">✳</span> Visible clues
          </h3>
          {result.matchingIndicators.map((item, index) => (
            <p className="insight-row" data-row-index={index} key={item}>
              <span /> {item}
            </p>
          ))}
        </div>
      )}
      {result.uncertainIndicators?.length > 0 && (
        <div className="insight-block uncertain-block">
          <h3>
            <CircleHelp size={15} /> What a photo can&apos;t tell us
          </h3>
          {result.uncertainIndicators.map((item) => (
            <p className="uncertain-row" key={item}>
              {item}
            </p>
          ))}
        </div>
      )}
      <div className="result-footnote">
        Visual learning, not an authenticity certificate.
      </div>
      <button
        className="btn btn-outline report-button no-print"
        onClick={() => {
          const previousTitle = document.title;
          document.title = `Karigar craft report - ${result.category}`;
          window.addEventListener(
            "afterprint",
            () => {
              document.title = previousTitle;
            },
            { once: true },
          );
          window.print();
        }}
      >
        Download report
      </button>
    </div>
  );
}
