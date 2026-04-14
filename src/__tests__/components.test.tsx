/**
 * Component rendering tests — validates that UI components
 * render correct content based on state, and respond properly
 * to readiness conditions, blocked states, and transitions.
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { StateBadge } from "@/components/ui/StateBadge";
import { Notification } from "@/components/ui/Notification";
import { Footer } from "@/components/ui/Footer";
import { StatCard } from "@/components/ui/StatCard";
import { RequirementItem } from "@/components/dashboard/RequirementItem";
import { ActionPanel } from "@/components/dashboard/ActionPanel";
import { ReadinessChecklist } from "@/components/dashboard/ReadinessChecklist";
import { EventMetrics } from "@/components/dashboard/EventMetrics";
import { getTokens } from "@/lib/theme";
import { Requirement, EventState } from "@/lib/types";

const darkTokens = getTokens("dark");
const lightTokens = getTokens("light");

// ── Helpers ──────────────────────────────────────────────────────────

function makeRequirements(overrides: Partial<Record<string, boolean>> = {}): Requirement[] {
  return [
    { id: "crew", label: "Production Crew Assigned", description: "A crew must be assigned", satisfied: overrides.crew ?? false, icon: "crew" },
    { id: "ingest", label: "Streaming Ingest Configured", description: "RTMP endpoint required", satisfied: overrides.ingest ?? false, icon: "stream" },
    { id: "pricing", label: "Ticket Pricing Configured", description: "Set ticket price", satisfied: overrides.pricing ?? true, icon: "ticket" },
  ];
}

// ── StateBadge ───────────────────────────────────────────────────────

describe("StateBadge", () => {
  it.each<EventState>(["DRAFT", "SCHEDULED", "READY", "LIVE", "COMPLETED", "REPLAY"])(
    "renders the correct label for %s state",
    (state) => {
      render(<StateBadge state={state} theme="dark" />);
      const labels: Record<EventState, string> = {
        DRAFT: "Draft", SCHEDULED: "Scheduled", READY: "Ready",
        LIVE: "Live", COMPLETED: "Completed", REPLAY: "Replay",
      };
      expect(screen.getByText(labels[state])).toBeInTheDocument();
    }
  );

  it("renders in light theme without errors", () => {
    render(<StateBadge state="LIVE" theme="light" />);
    expect(screen.getByText("Live")).toBeInTheDocument();
  });
});

// ── Notification ─────────────────────────────────────────────────────

describe("Notification", () => {
  it("displays the error message", () => {
    render(<Notification message="Something went wrong" type="error" tokens={darkTokens} />);
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("displays a success message", () => {
    render(<Notification message="Event is now: Live" type="success" tokens={darkTokens} />);
    expect(screen.getByText("Event is now: Live")).toBeInTheDocument();
  });

  it("displays an info message", () => {
    render(<Notification message="Loading..." type="info" tokens={lightTokens} />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });
});

// ── Footer ───────────────────────────────────────────────────────────

describe("Footer", () => {
  it("renders the label text", () => {
    render(<Footer label="Host Portal · Events Overview" borderColor="#fff" textColor="#aaa" sepColor="#555" />);
    expect(screen.getByText("Host Portal · Events Overview")).toBeInTheDocument();
  });

  it("renders the LIV DOT branding", () => {
    render(<Footer label="Test" borderColor="#fff" textColor="#aaa" sepColor="#555" />);
    expect(screen.getByText(/LIV/)).toBeInTheDocument();
    expect(screen.getByText(/DOT/)).toBeInTheDocument();
  });
});

// ── StatCard ─────────────────────────────────────────────────────────

describe("StatCard", () => {
  it("renders label and value", () => {
    render(<StatCard label="Tickets Sold" value="1,847" accent="#5055d0" bg="#fff" border="#eee" labelColor="#999" />);
    expect(screen.getByText("Tickets Sold")).toBeInTheDocument();
    expect(screen.getByText("1,847")).toBeInTheDocument();
  });

  it("renders numeric values", () => {
    render(<StatCard label="Total Events" value={6} accent="#5055d0" bg="#fff" border="#eee" labelColor="#999" />);
    expect(screen.getByText("6")).toBeInTheDocument();
  });
});

// ── RequirementItem ──────────────────────────────────────────────────

describe("RequirementItem", () => {
  it("renders the requirement label and description", () => {
    const req = makeRequirements({ crew: true })[0];
    render(
      <RequirementItem requirement={req} onToggle={jest.fn()} toggleable={true} tokens={darkTokens} />
    );
    expect(screen.getByText("Production Crew Assigned")).toBeInTheDocument();
    expect(screen.getByText("A crew must be assigned")).toBeInTheDocument();
  });

  it("calls onToggle when clicked and toggleable", () => {
    const onToggle = jest.fn();
    const req = makeRequirements()[0];
    render(
      <RequirementItem requirement={req} onToggle={onToggle} toggleable={true} tokens={darkTokens} />
    );
    fireEvent.click(screen.getByText("Production Crew Assigned"));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it("does NOT call onToggle when not toggleable (post-live)", () => {
    const onToggle = jest.fn();
    const req = makeRequirements()[0];
    render(
      <RequirementItem requirement={req} onToggle={onToggle} toggleable={false} tokens={darkTokens} />
    );
    fireEvent.click(screen.getByText("Production Crew Assigned"));
    expect(onToggle).not.toHaveBeenCalled();
  });
});

// ── ReadinessChecklist ───────────────────────────────────────────────

describe("ReadinessChecklist", () => {
  it("shows the correct count of satisfied requirements", () => {
    const reqs = makeRequirements({ crew: true, ingest: false, pricing: true });
    render(
      <ReadinessChecklist requirements={reqs} eventState="SCHEDULED" onToggle={jest.fn()} theme="dark" tokens={darkTokens} />
    );
    // 2 out of 3 satisfied
    expect(screen.getByText(/2/)).toBeInTheDocument();
    expect(screen.getByText(/\/3/)).toBeInTheDocument();
  });

  it("shows 'All Clear' when all requirements are satisfied", () => {
    const reqs = makeRequirements({ crew: true, ingest: true, pricing: true });
    render(
      <ReadinessChecklist requirements={reqs} eventState="SCHEDULED" onToggle={jest.fn()} theme="dark" tokens={darkTokens} />
    );
    expect(screen.getByText("All Clear")).toBeInTheDocument();
  });

  it("shows blocking count when requirements are unmet", () => {
    const reqs = makeRequirements({ crew: false, ingest: false, pricing: true });
    render(
      <ReadinessChecklist requirements={reqs} eventState="SCHEDULED" onToggle={jest.fn()} theme="dark" tokens={darkTokens} />
    );
    expect(screen.getByText("2 Blocking")).toBeInTheDocument();
  });

  it("shows toggle hint for pre-live states", () => {
    const reqs = makeRequirements();
    render(
      <ReadinessChecklist requirements={reqs} eventState="DRAFT" onToggle={jest.fn()} theme="dark" tokens={darkTokens} />
    );
    expect(screen.getByText("Click items to toggle for demo")).toBeInTheDocument();
  });

  it("hides toggle hint for post-live states", () => {
    const reqs = makeRequirements({ crew: true, ingest: true, pricing: true });
    render(
      <ReadinessChecklist requirements={reqs} eventState="COMPLETED" onToggle={jest.fn()} theme="dark" tokens={darkTokens} />
    );
    expect(screen.queryByText("Click items to toggle for demo")).not.toBeInTheDocument();
  });
});

// ── ActionPanel ──────────────────────────────────────────────────────

describe("ActionPanel", () => {
  const baseProps = {
    requirements: makeRequirements(),
    theme: "dark" as const,
    tokens: darkTokens,
  };

  it("shows 'Schedule Event' action for DRAFT state", () => {
    render(
      <ActionPanel
        {...baseProps}
        eventState="DRAFT"
        allSatisfied={false}
        canAdvance={true}
        transitioning={false}
        onAdvance={jest.fn()}
        getNextAction={() => "Schedule Event"}
      />
    );
    expect(screen.getByText("Schedule Event")).toBeInTheDocument();
  });

  it("shows blocked message when SCHEDULED and requirements unmet", () => {
    const reqs = makeRequirements({ crew: false, ingest: false, pricing: true });
    render(
      <ActionPanel
        {...baseProps}
        requirements={reqs}
        eventState="SCHEDULED"
        allSatisfied={false}
        canAdvance={false}
        transitioning={false}
        onAdvance={jest.fn()}
        getNextAction={() => "Complete Requirements"}
      />
    );
    expect(screen.getByText(/Blocked:/)).toBeInTheDocument();
    expect(screen.getByText(/Production Crew Assigned/)).toBeInTheDocument();
    expect(screen.getByText(/Streaming Ingest Configured/)).toBeInTheDocument();
  });

  it("does NOT show blocked message when all requirements are met", () => {
    const reqs = makeRequirements({ crew: true, ingest: true, pricing: true });
    render(
      <ActionPanel
        {...baseProps}
        requirements={reqs}
        eventState="SCHEDULED"
        allSatisfied={true}
        canAdvance={true}
        transitioning={false}
        onAdvance={jest.fn()}
        getNextAction={() => "Mark as Ready"}
      />
    );
    expect(screen.queryByText(/Blocked:/)).not.toBeInTheDocument();
    expect(screen.getByText("Mark as Ready")).toBeInTheDocument();
  });

  it("shows 'Go Live' for READY state", () => {
    render(
      <ActionPanel
        {...baseProps}
        eventState="READY"
        allSatisfied={true}
        canAdvance={true}
        transitioning={false}
        onAdvance={jest.fn()}
        getNextAction={() => "Go Live"}
      />
    );
    expect(screen.getByText("Go Live")).toBeInTheDocument();
  });

  it("shows 'End Broadcast' for LIVE state", () => {
    render(
      <ActionPanel
        {...baseProps}
        eventState="LIVE"
        allSatisfied={true}
        canAdvance={true}
        transitioning={false}
        onAdvance={jest.fn()}
        getNextAction={() => "End Broadcast"}
      />
    );
    expect(screen.getByText("End Broadcast")).toBeInTheDocument();
  });

  it("shows lifecycle complete message for REPLAY state", () => {
    render(
      <ActionPanel
        {...baseProps}
        eventState="REPLAY"
        allSatisfied={true}
        canAdvance={false}
        transitioning={false}
        onAdvance={jest.fn()}
        getNextAction={() => null}
      />
    );
    expect(screen.getByText("Event lifecycle complete")).toBeInTheDocument();
  });

  it("calls onAdvance when action button is clicked", () => {
    const onAdvance = jest.fn();
    render(
      <ActionPanel
        {...baseProps}
        eventState="DRAFT"
        allSatisfied={false}
        canAdvance={true}
        transitioning={false}
        onAdvance={onAdvance}
        getNextAction={() => "Schedule Event"}
      />
    );
    fireEvent.click(screen.getByText("Schedule Event"));
    expect(onAdvance).toHaveBeenCalledTimes(1);
  });

  it("disables button when transitioning", () => {
    render(
      <ActionPanel
        {...baseProps}
        eventState="DRAFT"
        allSatisfied={false}
        canAdvance={true}
        transitioning={true}
        onAdvance={jest.fn()}
        getNextAction={() => "Schedule Event"}
      />
    );
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });

  it("disables button when SCHEDULED and requirements unmet", () => {
    render(
      <ActionPanel
        {...baseProps}
        eventState="SCHEDULED"
        allSatisfied={false}
        canAdvance={false}
        transitioning={false}
        onAdvance={jest.fn()}
        getNextAction={() => "Complete Requirements"}
      />
    );
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });

  it("shows current state description", () => {
    render(
      <ActionPanel
        {...baseProps}
        eventState="LIVE"
        allSatisfied={true}
        canAdvance={true}
        transitioning={false}
        onAdvance={jest.fn()}
        getNextAction={() => "End Broadcast"}
      />
    );
    expect(screen.getByText("Currently broadcasting to viewers")).toBeInTheDocument();
  });
});

// ── EventMetrics ─────────────────────────────────────────────────────

describe("EventMetrics", () => {
  const metrics = [
    { label: "Tickets Sold", value: "1,847", sub: "of 5,000" },
    { label: "Revenue", value: "₦14.8M", sub: "gross" },
    { label: "Viewers", value: "—", sub: "not live" },
    { label: "Duration", value: "0:00:00", sub: "total" },
  ];

  it("renders all metric cards", () => {
    render(<EventMetrics metrics={metrics} tokens={darkTokens} />);
    expect(screen.getByText("Tickets Sold")).toBeInTheDocument();
    expect(screen.getByText("Revenue")).toBeInTheDocument();
    expect(screen.getByText("Viewers")).toBeInTheDocument();
    expect(screen.getByText("Duration")).toBeInTheDocument();
  });

  it("renders metric values", () => {
    render(<EventMetrics metrics={metrics} tokens={darkTokens} />);
    expect(screen.getByText("1,847")).toBeInTheDocument();
    expect(screen.getByText("₦14.8M")).toBeInTheDocument();
  });

  it("renders sub-labels", () => {
    render(<EventMetrics metrics={metrics} tokens={darkTokens} />);
    expect(screen.getByText("of 5,000")).toBeInTheDocument();
    expect(screen.getByText("gross")).toBeInTheDocument();
  });
});
