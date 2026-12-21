"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Arrow, Dot, TextLink } from "./shared";

const steps = [
  {
    label: "Upload",
    title: "Open a head CT study.",
    copy: "The proposed workflow starts with a de-identified, non-contrast head CT. Integration with hospital PACS and RIS systems is a design goal.",
  },
  {
    label: "Analyze",
    title: "Check for priority flags.",
    copy: "Orasis AI would flag a possible finding for earlier review. This example shows how an area of interest could appear on the scan.",
  },
  {
    label: "Review",
    title: "Compare the images.",
    copy: "Turn the overlay on and off to compare the highlighted area with the original scan. The radiologist decides which findings to keep.",
  },
  {
    label: "Report",
    title: "Report with confidence.",
    copy: "The radiologist could edit the proposed findings, remove suggestions and write the final impression before signing the report.",
  },
];
export function Workflow() {
  const [index, setIndex] = useState(0);
  const [highlight, setHighlight] = useState(true);
  const bar = useRef<HTMLDivElement>(null);
  const show = index === 1 || (index === 2 && highlight);
  const step = steps[index],
    next = steps[index + 1];
  function advance() {
    setIndex(index + 1);
    bar.current
      ?.querySelectorAll("button")
      [index + 1].focus({ preventScroll: true });
    bar.current?.scrollIntoView({ block: "start" });
  }
  return (
    <section className="pad" id="how-it-works">
      <Dot>How it works</Dot>
      <h2 id="workflow">The proposed workflow.</h2>
      <div className="steps" ref={bar}>
        {steps.map(({ label }, i) => (
          <button
            key={label}
            aria-pressed={i === index}
            aria-controls="workflow-scene"
            onClick={() => setIndex(i)}
          >
            <span className="mono">0{i + 1}</span>
            {label}
          </button>
        ))}
      </div>
      <div id="workflow-scene" className="scene">
        <div className="screen">
          {index === 3 ? (
            <div className="report">
              <Dot>Draft · Example only</Dot>
              <h3>Structured report</h3>
              <span>Findings</span>
              <p>Highlighted region pending review.</p>
              <span>Impression</span>
              <p>To be completed by the radiologist.</p>
            </div>
          ) : (
            <Image
              src={
                show
                  ? "/images/with-heatmap.jpg"
                  : "/images/without-heatmap.jpg"
              }
              width={1254}
              height={1254}
              sizes="(max-width:850px) 88vw,40vw"
              alt={
                show
                  ? "Example scan with suggested area highlighted"
                  : "Example scan without highlight"
              }
            />
          )}
          {index === 2 && (
            <button
              className="overlay mono"
              onClick={() => setHighlight(!highlight)}
            >
              {highlight ? "Hide" : "Show"} overlay
            </button>
          )}
        </div>
        <div aria-live="polite">
          <Dot key={index}>Step {index + 1} of 4</Dot>
          <h3 key={step.title}>{step.title}</h3>
          <p>{step.copy}</p>
          {next ? (
            <button className="next" onClick={advance}>
              Next · {next.label}
              <Arrow />
            </button>
          ) : (
            <TextLink href="/data-partner">Discuss a partnership</TextLink>
          )}
        </div>
      </div>
    </section>
  );
}
